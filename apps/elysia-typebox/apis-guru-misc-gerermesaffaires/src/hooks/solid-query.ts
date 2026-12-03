import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getBoxMenusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.box.menus.get>>['error'], null>,
>(options?: Parameters<typeof client.box.menus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBoxMenusQueryKey>
  >({
    queryKey: getBoxMenusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.box.menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBoxMenus<
  TData = Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.box.menus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.box.menus.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getBoxMenusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.box.menus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBoxMenusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBusinessGroupsQueryKey(
  options?: Parameters<(typeof client)['business-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups', keyArgs] as const
}

export function getBusinessGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['business-groups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessGroupsQueryKey>
  >({
    queryKey: getBusinessGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-groups'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBusinessGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBusinessGroupsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBusinessGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchBusinessGroups<
  TError = Exclude<Awaited<ReturnType<(typeof client)['business-groups']['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchBusinessGroupsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBusinessGroupsAllQueryKey(
  options?: Parameters<(typeof client)['business-groups']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups/all', keyArgs] as const
}

export function getBusinessGroupsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['business-groups']['all']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessGroupsAllQueryKey>
  >({
    queryKey: getBusinessGroupsAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-groups'].all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBusinessGroupsAll<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['business-groups']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessGroupsAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['business-groups']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBusinessGroupsAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getBusinessGroupsIdQueryKey(
  params: Parameters<(typeof client)['business-groups']>[0],
) {
  return ['business-groups', '/business-groups/{id}', params] as const
}

export function getBusinessGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['business-groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessGroupsIdQueryKey>
  >({
    queryKey: getBusinessGroupsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-groups'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBusinessGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['business-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessGroupsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getBusinessGroupsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getBusinessGroupsIdSpacesQueryKey(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['business-groups', '/business-groups/{id}/spaces', params, keyArgs] as const
}

export function getBusinessGroupsIdSpacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['business-groups']>[0],
  options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBusinessGroupsIdSpacesQueryKey>
  >({
    queryKey: getBusinessGroupsIdSpacesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['business-groups'](params).spaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBusinessGroupsIdSpaces<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['business-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBusinessGroupsIdSpacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getBusinessGroupsIdSpacesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<(typeof client)['business-groups']>[0],
  params2: Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0],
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
      const { data, error } = await client['business-groups'](params)
        .spaces(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteBusinessGroupsIdSpacesSpaceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['business-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteBusinessGroupsIdSpacesSpaceIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
      const { data, error } = await client['business-groups'](params)
        .spaces(params2)
        ['legal-entities'](params3)
        .customers(params4)
        ['guest-in-space'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace<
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
  params: () => Parameters<(typeof client)['business-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >['customers']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
      const { data, error } = await client['business-groups'](params)
        .spaces(params2)
        ['legal-entities'](params3)
        .customers(params4)
        .spaces.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces<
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
  params: () => Parameters<(typeof client)['business-groups']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['business-groups']>['spaces']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['business-groups']>['spaces']>['legal-entities']
    >['customers']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHubBusinessGroupsIdMenusQueryKey(
  params: Parameters<(typeof client.hub)['business-groups']>[0],
) {
  return ['hub', '/hub/business-groups/{Id}/menus', params] as const
}

export function getHubBusinessGroupsIdMenusQueryOptions<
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
  params: Parameters<(typeof client.hub)['business-groups']>[0],
  options?: Parameters<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHubBusinessGroupsIdMenusQueryKey>
  >({
    queryKey: getHubBusinessGroupsIdMenusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub['business-groups'](params).menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHubBusinessGroupsIdMenus<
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
  params: () => Parameters<(typeof client.hub)['business-groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHubBusinessGroupsIdMenusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.hub)['business-groups']>['menus']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHubBusinessGroupsIdMenusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostHubDocuments<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.documents.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hub.documents.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hub.documents.post>[0]
            options?: Parameters<typeof client.hub.documents.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHubDocumentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHubMenusQueryKey() {
  return ['hub', '/hub/menus'] as const
}

export function getHubMenusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.get>>['error'], null>,
>(options?: Parameters<typeof client.hub.menus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubMenusQueryKey>
  >({
    queryKey: getHubMenusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub.menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHubMenus<
  TData = Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hub.menus.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHubMenusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hub.menus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHubMenusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getHubMenusAllQueryKey() {
  return ['hub', '/hub/menus/all'] as const
}

export function getHubMenusAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.all.get>>['error'], null>,
>(options?: Parameters<typeof client.hub.menus.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHubMenusAllQueryKey>
  >({
    queryKey: getHubMenusAllQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub.menus.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHubMenusAll<
  TData = Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.hub.menus.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.hub.menus.all.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHubMenusAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.hub.menus.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHubMenusAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostHubPayslips<
  TError = Exclude<Awaited<ReturnType<typeof client.hub.payslips.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.hub.payslips.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.hub.payslips.post>[0]
            options?: Parameters<typeof client.hub.payslips.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHubPayslipsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.hub.spaces>[0]) {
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
      const { data, error } = await client.hub.spaces(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHubSpacesSpaceIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hub.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHubSpacesSpaceIdDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHubSpacesSpaceIdMenusQueryKey(params: Parameters<typeof client.hub.spaces>[0]) {
  return ['hub', '/hub/spaces/{spaceId}/menus', params] as const
}

export function getHubSpacesSpaceIdMenusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.hub.spaces>[0],
  options?: Parameters<ReturnType<typeof client.hub.spaces>['menus']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHubSpacesSpaceIdMenusQueryKey>
  >({
    queryKey: getHubSpacesSpaceIdMenusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.hub
        .spaces(params)
        .menus.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHubSpacesSpaceIdMenus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.hub.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['menus']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHubSpacesSpaceIdMenusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.hub.spaces>['menus']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHubSpacesSpaceIdMenusQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.hub.spaces>[0]) {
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
      const { data, error } = await client.hub.spaces(params).payslips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostHubSpacesSpaceIdPayslips<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.hub.spaces>['payslips']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.hub.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostHubSpacesSpaceIdPayslipsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMenusQueryKey() {
  return ['menus', '/menus'] as const
}

export function getMenusQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.menus.get>>['error'], null>,
>(options?: Parameters<typeof client.menus.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMenusQueryKey>
  >({
    queryKey: getMenusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.menus.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMenus<
  TData = Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.menus.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.menus.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMenusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.menus.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMenusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.menus>[0]) {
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
      const { data, error } = await client.menus(params).documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMenusMenuIdDocuments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.menus>['documents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.menus>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMenusMenuIdDocumentsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProfileQueryKey(options?: Parameters<typeof client.profile.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile', keyArgs] as const
}

export function getProfileQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(options?: Parameters<typeof client.profile.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getProfileQueryKey>
  >({
    queryKey: getProfileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profile.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProfile<
  TData = Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.profile.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.profile.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getProfileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.profile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProfileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.post>[0]
            options?: Parameters<typeof client.profile.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchProfile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.patch>[0]
            options?: Parameters<typeof client.profile.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchProfileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchProfileEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.email.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.email.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.email.patch>[0]
            options?: Parameters<typeof client.profile.email.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchProfileEmailMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getProfileIdFileQueryKey(
  options?: Parameters<(typeof client.profile)['id-file']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['profile', '/profile/id-file', keyArgs] as const
}

export function getProfileIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.profile)['id-file']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getProfileIdFileQueryKey>
  >({
    queryKey: getProfileIdFileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.profile['id-file'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createProfileIdFile<
  TData = Extract<
    Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.profile)['id-file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getProfileIdFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.profile)['id-file']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getProfileIdFileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPatchProfileMobile<
  TError = Exclude<Awaited<ReturnType<typeof client.profile.mobile.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.profile.mobile.patch>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.profile.mobile.patch>[0]
            options?: Parameters<typeof client.profile.mobile.patch>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchProfileMobileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getRegistrationQueryKey(options: Parameters<typeof client.registration.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registration', '/registration', keyArgs] as const
}

export function getRegistrationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registration.get>>['error'], null>,
>(options: Parameters<typeof client.registration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegistrationQueryKey>
  >({
    queryKey: getRegistrationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.registration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createRegistration<
  TData = Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registration.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.registration.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getRegistrationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.registration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getRegistrationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registration.post>[0]
            options?: Parameters<typeof client.registration.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostRegistrationMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSessionQueryKey() {
  return ['session', '/session'] as const
}

export function getSessionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(options?: Parameters<typeof client.session.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSessionQueryKey>
  >({
    queryKey: getSessionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.session.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSession<
  TData = Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.session.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.session.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSessionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.session.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSpacesQueryKey(options?: Parameters<typeof client.spaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces', keyArgs] as const
}

export function getSpacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(options?: Parameters<typeof client.spaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesQueryKey>
  >({
    queryKey: getSpacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSpaces<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSpaces<
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.spaces.post>[0]
            options?: Parameters<typeof client.spaces.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesAllQueryKey(options?: Parameters<typeof client.spaces.all.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/all', keyArgs] as const
}

export function getSpacesAllQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.all.get>>['error'], null>,
>(options?: Parameters<typeof client.spaces.all.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesAllQueryKey>
  >({
    queryKey: getSpacesAllQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.spaces.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesAll<
  TData = Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.spaces.all.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.spaces.all.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.spaces.all.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesAllQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSpacesIdQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}', params] as const
}

export function getSpacesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdQueryKey>
  >({
    queryKey: getSpacesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getDeleteSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'DELETE'] as const
}

export function getDeleteSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchSpacesIdMutationKey() {
  return ['spaces', '/spaces/{id}', 'PATCH'] as const
}

export function getPatchSpacesIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.spaces>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdAccountingYearQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/accounting-year', params, keyArgs] as const
}

export function getSpacesIdAccountingYearQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdAccountingYearQueryKey>
  >({
    queryKey: getSpacesIdAccountingYearQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['accounting-year'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdAccountingYear<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdAccountingYearQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['accounting-year']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdAccountingYearQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params)['accounting-year'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdAccountingYear<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['accounting-year']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdAccountingYearMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdCollectiveDecisionQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/collective-decision', params, keyArgs] as const
}

export function getSpacesIdCollectiveDecisionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdCollectiveDecisionQueryKey>
  >({
    queryKey: getSpacesIdCollectiveDecisionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['collective-decision'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdCollectiveDecision<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdCollectiveDecisionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['collective-decision']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdCollectiveDecisionQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params)['collective-decision'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdCollectiveDecision<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['collective-decision']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdCollectiveDecisionMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdCompanyEntitiesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/company-entities', params, keyArgs] as const
}

export function getSpacesIdCompanyEntitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdCompanyEntitiesQueryKey>
  >({
    queryKey: getSpacesIdCompanyEntitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['company-entities'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdCompanyEntities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdCompanyEntitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdCompanyEntitiesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params)['company-entities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdCompanyEntities<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdCompanyEntitiesMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdCompanyEntitiesAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/company-entities/all', params, keyArgs] as const
}

export function getSpacesIdCompanyEntitiesAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdCompanyEntitiesAllQueryKey>
  >({
    queryKey: getSpacesIdCompanyEntitiesAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['company-entities'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdCompanyEntitiesAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['company-entities']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdCompanyEntitiesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['company-entities']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdCompanyEntitiesAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesIdCompanyEntitiesCompanyIdQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
) {
  return ['spaces', '/spaces/{id}/company-entities/{companyId}', params, params2] as const
}

export function getSpacesIdCompanyEntitiesCompanyIdQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdCompanyEntitiesCompanyIdQueryKey>
  >({
    queryKey: getSpacesIdCompanyEntitiesCompanyIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['company-entities'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdCompanyEntitiesCompanyId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdCompanyEntitiesCompanyIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdCompanyEntitiesCompanyIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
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
        .spaces(params)
        ['company-entities'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdCompanyEntitiesCompanyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['company-entities']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdCompanyEntitiesCompanyIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
) {
  return ['spaces', '/spaces/{id}/company-entities/{personId}/details', params, params2] as const
}

export function getSpacesIdCompanyEntitiesPersonIdDetailsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey>
  >({
    queryKey: getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['company-entities'](params2)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdCompanyEntitiesPersonIdDetails<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesIdCompanyEntitiesPersonIdDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdCompanyEntitiesPersonIdDetailsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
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
        .spaces(params)
        ['company-entities'](params2)
        .details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdCompanyEntitiesPersonIdDetails<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdCompanyEntitiesPersonIdDetailsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
  >[0],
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
        .spaces(params)
        ['company-entities'](params2)
        .details(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignation<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['company-entities']>['details']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesIdCompanyEntitiesPersonIdDetailsDesignationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).documents.download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdDocumentsDownload<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['download']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdDocumentsDownloadMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey(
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

export function getSpacesIdFoldersFolderIdPersonsMemberIdQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey>
  >({
    queryKey: getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .persons(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdFoldersFolderIdPersonsMemberId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesIdFoldersFolderIdPersonsMemberIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdFoldersFolderIdPersonsMemberIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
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
        .spaces(params)
        .folders(params2)
        .persons(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdFoldersFolderIdPersonsMemberId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdFoldersFolderIdPersonsMemberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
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
        .spaces(params)
        .folders(params2)
        .persons(params3)
        .activeaccess.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccess<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesIdFoldersFolderIdPersonsMemberIdActiveaccessMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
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
        .spaces(params)
        .folders(params2)
        .persons(params3)
        .unactiveaccess.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccess<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesIdFoldersFolderIdPersonsMemberIdUnactiveaccessMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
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
        .spaces(params)
        .folders(params2)
        .persons(params3)
        ['guest-in-space'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpace<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSpacesIdFoldersFolderIdPersonsPersonIdGuestInSpaceMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdGroupsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/groups', params, keyArgs] as const
}

export function getSpacesIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdGroupsQueryKey>
  >({
    queryKey: getSpacesIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdGroupsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdGroupsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdGroupsAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/groups/all', params, keyArgs] as const
}

export function getSpacesIdGroupsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdGroupsAllQueryKey>
  >({
    queryKey: getSpacesIdGroupsAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .groups.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdGroupsAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['groups']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdGroupsAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['groups']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdGroupsAllQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSpacesIdGroupsGroupIdQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
) {
  return ['spaces', '/spaces/{id}/groups/{groupId}', params, params2] as const
}

export function getSpacesIdGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdGroupsGroupIdQueryKey>
  >({
    queryKey: getSpacesIdGroupsGroupIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .groups(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdGroupsGroupIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdGroupsGroupIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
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
      const { data, error } = await client.spaces(params).groups(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['groups']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0],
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
        .spaces(params)
        .groups(params2)
        .folders(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesIdGroupsGroupIdFoldersFolderId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdGroupsGroupIdFoldersFolderIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0],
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
        .spaces(params)
        .groups(params2)
        .folders(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdGroupsGroupIdFoldersFolderId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdGroupsGroupIdFoldersFolderIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0],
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
        .spaces(params)
        .groups(params2)
        .persons(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesIdGroupsGroupIdPersonsMemberId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdGroupsGroupIdPersonsMemberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0],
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
        .spaces(params)
        .groups(params2)
        .persons(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdGroupsGroupIdPersonsMemberId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['groups']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['groups']>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdGroupsGroupIdPersonsMemberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdLegalQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/legal', params] as const
}

export function getSpacesIdLegalQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['legal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdLegalQueryKey>
  >({
    queryKey: getSpacesIdLegalQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .legal.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdLegal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdLegalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['legal']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdLegalQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).legal.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdLegal<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['legal']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdLegalMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdLogoQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/logo', params] as const
}

export function getSpacesIdLogoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['logo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdLogoQueryKey>
  >({
    queryKey: getSpacesIdLogoQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .logo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdLogo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['logo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdLogoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['logo']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdLogoQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getSpacesIdPersonsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons', params, keyArgs] as const
}

export function getSpacesIdPersonsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPersonsQueryKey>
  >({
    queryKey: getSpacesIdPersonsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdPersons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdPersonsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdPersonsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).persons.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdPersons<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdPersonsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdPersonsAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons/all', params, keyArgs] as const
}

export function getSpacesIdPersonsAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPersonsAllQueryKey>
  >({
    queryKey: getSpacesIdPersonsAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdPersonsAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['persons']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdPersonsAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['persons']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdPersonsAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        .player.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdPersonsMemberIdPlayer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['player']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdPersonsMemberIdPlayerMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdPersonsPersonIdQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}', params, params2] as const
}

export function getSpacesIdPersonsPersonIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPersonsPersonIdQueryKey>
  >({
    queryKey: getSpacesIdPersonsPersonIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdPersonsPersonId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdPersonsPersonIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdPersonsPersonIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
      const { data, error } = await client.spaces(params).persons(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdPersonsPersonIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
      const { data, error } = await client.spaces(params).persons(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdPersonsPersonId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdPersonsPersonIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdPersonsPersonIdDetailsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}/details', params, params2] as const
}

export function getSpacesIdPersonsPersonIdDetailsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPersonsPersonIdDetailsQueryKey>
  >({
    queryKey: getSpacesIdPersonsPersonIdDetailsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .details.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdPersonsPersonIdDetails<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdPersonsPersonIdDetailsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdPersonsPersonIdDetailsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        .details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdPersonsPersonIdDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdPersonsPersonIdDetailsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>[0],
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
        .spaces(params)
        .persons(params2)
        .details(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesIdPersonsPersonIdDetailsDesignation<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['details']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdPersonsPersonIdDetailsDesignationMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdPersonsPersonIdFoldersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/persons/{personId}/folders', params, params2, keyArgs] as const
}

export function getSpacesIdPersonsPersonIdFoldersQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPersonsPersonIdFoldersQueryKey>
  >({
    queryKey: getSpacesIdPersonsPersonIdFoldersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdPersonsPersonIdFolders<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdPersonsPersonIdFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdPersonsPersonIdFoldersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesIdPersonsPersonIdGroupsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}/groups', params, params2] as const
}

export function getSpacesIdPersonsPersonIdGroupsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPersonsPersonIdGroupsQueryKey>
  >({
    queryKey: getSpacesIdPersonsPersonIdGroupsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdPersonsPersonIdGroups<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdPersonsPersonIdGroupsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['groups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdPersonsPersonIdGroupsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesIdPersonsPersonIdPortfoliosQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{id}/persons/{personId}/portfolios', params, params2] as const
}

export function getSpacesIdPersonsPersonIdPortfoliosQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdPersonsPersonIdPortfoliosQueryKey>
  >({
    queryKey: getSpacesIdPersonsPersonIdPortfoliosQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .portfolios.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdPersonsPersonIdPortfolios<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesIdPersonsPersonIdPortfoliosQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdPersonsPersonIdPortfoliosQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        .portfolios.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdPersonsPersonIdPortfolios<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['portfolios']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdPersonsPersonIdPortfoliosMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['portfolios']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']>[0],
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
        .spaces(params)
        .portfolios(params2)
        .persons(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesIdPortfoliosPortfolioIdPersonsMemberId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['portfolios']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['portfolios']>['persons']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesIdPortfoliosPortfolioIdPersonsMemberIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdProfessionalVehiclesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{id}/professional-vehicles', params, keyArgs] as const
}

export function getSpacesIdProfessionalVehiclesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdProfessionalVehiclesQueryKey>
  >({
    queryKey: getSpacesIdProfessionalVehiclesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['professional-vehicles'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdProfessionalVehicles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdProfessionalVehiclesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['professional-vehicles']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdProfessionalVehiclesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
        .spaces(params)
        ['professional-vehicles'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdProfessionalVehicles<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['professional-vehicles']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdProfessionalVehiclesMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdSettingsNf203LogsQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/settings/nf203/logs', params] as const
}

export function getSpacesIdSettingsNf203LogsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdSettingsNf203LogsQueryKey>
  >({
    queryKey: getSpacesIdSettingsNf203LogsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .settings.nf203.logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdSettingsNf203Logs<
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
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdSettingsNf203LogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdSettingsNf203LogsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).settings.nf203.logs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdSettingsNf203Logs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.spaces>['settings']['nf203']['logs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdSettingsNf203LogsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdStatusQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/status', params] as const
}

export function getSpacesIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdStatusQueryKey>
  >({
    queryKey: getSpacesIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['status']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdStatusMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['status']>[0],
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
      const { data, error } = await client.spaces(params).status(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesIdStatusCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['status']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['status']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdStatusCodeMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdTaxContractsQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/tax-contracts', params] as const
}

export function getSpacesIdTaxContractsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdTaxContractsQueryKey>
  >({
    queryKey: getSpacesIdTaxContractsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['tax-contracts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdTaxContracts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdTaxContractsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['tax-contracts']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesIdTaxContractsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params)['tax-contracts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdTaxContracts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['tax-contracts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdTaxContractsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesIdTriggersQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{id}/triggers', params] as const
}

export function getSpacesIdTriggersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['triggers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesIdTriggersQueryKey>
  >({
    queryKey: getSpacesIdTriggersQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .triggers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesIdTriggers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['triggers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesIdTriggersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['triggers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSpacesIdTriggersQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['triggers']>[0],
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
      const { data, error } = await client.spaces(params).triggers(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesIdTriggersName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['triggers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesIdTriggersNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['triggers']>[0],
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
      const { data, error } = await client.spaces(params).triggers(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesIdTriggersName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['triggers']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['triggers']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesIdTriggersNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['common-folders']>[0],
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
        .spaces(params)
        ['common-folders'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdCommonFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['common-folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdCommonFoldersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['common-folders']>[0],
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
        .spaces(params)
        ['common-folders'](params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdCommonFoldersId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['common-folders']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['common-folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdCommonFoldersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/company-entities/{id}/follow-ups', params, params2] as const
}

export function getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey>
  >({
    queryKey: getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['company-entities'](params2)
        ['follow-ups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdCompanyEntitiesIdFollowUps<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['company-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['company-entities']>['follow-ups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdCompanyEntitiesIdFollowUpsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdCustomersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/customers', params, keyArgs] as const
}

export function getSpacesSpaceIdCustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdCustomersQueryKey>
  >({
    queryKey: getSpacesSpaceIdCustomersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdCustomers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdCustomersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdCustomersAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/customers/all', params, keyArgs] as const
}

export function getSpacesSpaceIdCustomersAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdCustomersAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdCustomersAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .customers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdCustomersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['customers']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdCustomersAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['customers']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdCustomersAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/documents', params, keyArgs] as const
}

export function getSpacesSpaceIdDocumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocuments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['documents']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['documents']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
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
      const { data, error } = await client.spaces(params).documents(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdDocumentsDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdDocumentsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/extend', params, params2] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdExtendQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .extend.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsDocumentIdExtend<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdExtendQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsDocumentIdExtendQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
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
        .spaces(params)
        .documents(params2)
        .extend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdDocumentsDocumentIdExtend<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['extend']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdDocumentsDocumentIdExtendMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/folders', params, params2] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdFoldersQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsDocumentIdFolders<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['folders']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsDocumentIdFoldersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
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
        .spaces(params)
        .documents(params2)
        .mailing.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdDocumentsDocumentIdMailing<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailing']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdDocumentsDocumentIdMailingMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey(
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

export function getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .mailingprice.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsDocumentIdMailingprice<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['mailingprice']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsDocumentIdMailingpriceQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{documentId}/versions', params, params2] as const
}

export function getSpacesSpaceIdDocumentsDocumentIdVersionsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsDocumentIdVersions<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdVersionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsDocumentIdVersionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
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
        .spaces(params)
        .documents(params2)
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdDocumentsDocumentIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdDocumentsDocumentIdVersionsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey(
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

export function getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .versions.current.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsDocumentIdVersionsCurrent<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['versions']['current']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsDocumentIdVersionsCurrentQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsIdAccessQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{id}/access', params, params2] as const
}

export function getSpacesSpaceIdDocumentsIdAccessQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsIdAccessQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsIdAccessQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .access.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsIdAccess<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdDocumentsIdAccessQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['access']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsIdAccessQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsIdAccountingQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{id}/accounting', params, params2] as const
}

export function getSpacesSpaceIdDocumentsIdAccountingQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsIdAccountingQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsIdAccountingQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .accounting.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsIdAccounting<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdDocumentsIdAccountingQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['accounting']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsIdAccountingQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdDocumentsIdDownloadQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/documents/{id}/download', params, params2] as const
}

export function getSpacesSpaceIdDocumentsIdDownloadQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdDocumentsIdDownloadQueryKey>
  >({
    queryKey: getSpacesSpaceIdDocumentsIdDownloadQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .documents(params2)
        .download.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdDocumentsIdDownload<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['documents']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdDocumentsIdDownloadQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['documents']>['download']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdDocumentsIdDownloadQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdEmployeesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employees', params, keyArgs] as const
}

export function getSpacesSpaceIdEmployeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdEmployeesQueryKey>
  >({
    queryKey: getSpacesSpaceIdEmployeesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .employees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdEmployees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdEmployeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdEmployeesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdEmployeesAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employees/all', params, keyArgs] as const
}

export function getSpacesSpaceIdEmployeesAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdEmployeesAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdEmployeesAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .employees.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdEmployeesAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employees']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdEmployeesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employees']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdEmployeesAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdEmployersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employers', params, keyArgs] as const
}

export function getSpacesSpaceIdEmployersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdEmployersQueryKey>
  >({
    queryKey: getSpacesSpaceIdEmployersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .employers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdEmployers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdEmployersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdEmployersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdEmployersAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/employers/all', params, keyArgs] as const
}

export function getSpacesSpaceIdEmployersAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdEmployersAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdEmployersAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .employers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdEmployersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['employers']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdEmployersAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['employers']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdEmployersAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdExtendQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{spaceId}/extend', params] as const
}

export function getSpacesSpaceIdExtendQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['extend']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdExtendQueryKey>
  >({
    queryKey: getSpacesSpaceIdExtendQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .extend.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdExtend<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdExtendQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['extend']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdExtendQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.spaces>[0]) {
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
      const { data, error } = await client.spaces(params).extend.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdExtend<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['extend']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdExtendMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders', params, keyArgs] as const
}

export function getSpacesSpaceIdFoldersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFolders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/all', params, keyArgs] as const
}

export function getSpacesSpaceIdFoldersAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['folders']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['folders']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['bank-statements'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['bank-statements'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdBankStatementsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['contractual-documents'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['contractual-documents'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdContractualDocumentsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['corporate-tax-declarations'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['corporate-tax-declarations'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['corporate-tax-declarations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdCorporateTaxDeclarationsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0],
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
        .spaces(params)
        .folders(params2)
        ['expense-proofs'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']>[0],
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
        .spaces(params)
        .folders(params2)
        ['expense-proofs'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdExpenseProofsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['expense-reports'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['expense-reports'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdExpenseReportsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0],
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
        .spaces(params)
        .folders(params2)
        .invoices(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0],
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
        .spaces(params)
        .folders(params2)
        .invoices(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersFolderIdInvoicesDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey(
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

export function getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
    >['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['nominative-social-declarations'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersFolderIdNominativeSocialDeclarationsDocumentIdQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0],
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
        .spaces(params)
        .folders(params2)
        ['other-taxes'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']>[0],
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
        .spaces(params)
        .folders(params2)
        ['other-taxes'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdOtherTaxesDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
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
        .spaces(params)
        .folders(params2)
        .payrolls(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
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
        .spaces(params)
        .folders(params2)
        .payrolls(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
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
        .spaces(params)
        .folders(params2)
        .payrolls(params3)
        .refresh.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefresh<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSpacesSpaceIdFoldersFolderIdPayrollsDocumentIdRefreshMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0],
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
        .spaces(params)
        .folders(params2)
        .payslips(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0],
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
        .spaces(params)
        .folders(params2)
        .payslips(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersFolderIdPayslipsDocumentIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['social-contracts'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['social-contracts'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdSocialContractsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['social-declarations'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['social-declarations'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdSocialDeclarationsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['vat-declarations'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['vat-declarations'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersFolderIdVatDeclarationsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
      const { data, error } = await client.spaces(params).folders(params2).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['accounting-year'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdAccountingYear<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdAccountingYearMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['accounting-year'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdAccountingYear<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdAccountingYearMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdAccountingsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/accountings', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdFoldersIdAccountingsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdAccountingsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdAccountingsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .accountings.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdAccountings<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdAccountingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdAccountingsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey(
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

export function getSpacesSpaceIdFoldersIdAccountingsJournalQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['accountings-journal'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdAccountingsJournal<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdAccountingsJournalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['accountings-journal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdAccountingsJournalQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdBankQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/bank', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdBankQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdBankQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdBankQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .bank.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdBank<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdBankQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdBankQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .bank.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdBankMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
      const { data, error } = await client.spaces(params).folders(params2).bank.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdBank<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdBankMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdBankStatementsQueryKey(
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

export function getSpacesSpaceIdFoldersIdBankStatementsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdBankStatementsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdBankStatementsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['bank-statements'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdBankStatements<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdBankStatementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdBankStatementsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['bank-statements'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdBankStatements<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['bank-statements']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdBankStatementsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['collective-decision'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdCollectiveDecision<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdCollectiveDecisionMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdCommonFoldersQueryKey(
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

export function getSpacesSpaceIdFoldersIdCommonFoldersQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdCommonFoldersQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdCommonFoldersQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['common-folders'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdCommonFolders<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdCommonFoldersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdCommonFoldersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['common-folders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdCommonFolders<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdCommonFoldersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey(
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

export function getSpacesSpaceIdFoldersIdCommonFoldersAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['common-folders'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdCommonFoldersAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdCommonFoldersAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['common-folders']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdCommonFoldersAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdContractingPartnerQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/contracting-partner', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdContractingPartnerQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdContractingPartnerQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdContractingPartnerQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['contracting-partner'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdContractingPartner<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractingPartnerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdContractingPartnerQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey(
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

export function getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['space']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['contracting-partner'].space.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdContractingPartnerSpace<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contracting-partner']['space']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdContractingPartnerSpaceQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey(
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

export function getSpacesSpaceIdFoldersIdContractualDocumentsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['contractual-documents'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdContractualDocuments<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractualDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-documents']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdContractualDocumentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['contractual-documents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdContractualDocuments<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdContractualDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey(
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

export function getSpacesSpaceIdFoldersIdContractualRelationshipQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['contractual-relationship'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdContractualRelationship<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdContractualRelationshipQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['contractual-relationship']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdContractualRelationshipQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey(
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

export function getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['coporate-tax-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdCoporateTaxDeclarations<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['coporate-tax-declarations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdCoporateTaxDeclarationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['coporate-tax-declarations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdCoporateTaxDeclarations<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdCoporateTaxDeclarationsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdCustomerQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/customer', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdCustomerQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdCustomerQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdCustomerQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .customer.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdCustomer<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdCustomerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdCustomerQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .customer.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdCustomerMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .customer.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['customer']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdCustomerMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey(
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

export function getSpacesSpaceIdFoldersIdDeliveriesJournalQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['deliveries-journal'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdDeliveriesJournal<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdDeliveriesJournalQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['deliveries-journal']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdDeliveriesJournalQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdDocumentsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/documents', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdFoldersIdDocumentsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdDocumentsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdDocumentsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .documents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdDocuments<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdDocumentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .documents.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdDocuments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdDocumentsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']>[0],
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
        .spaces(params)
        .folders(params2)
        .documents(params3)
        .detach.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetach<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['documents']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdDocumentsDocumentIdDetachMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdEmployeeQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/employee', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdEmployeeQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdEmployeeQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdEmployeeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .employee.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdEmployee<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdEmployeeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdEmployeeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .employee.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdEmployeeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .employee.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdEmployee<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['employee']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdEmployeeMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdExpenseProofsQueryKey(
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

export function getSpacesSpaceIdFoldersIdExpenseProofsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdExpenseProofsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdExpenseProofsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['expense-proofs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdExpenseProofs<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdExpenseProofsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdExpenseProofsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['expense-proofs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdExpenseProofs<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-proofs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdExpenseProofsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdExpenseReportsQueryKey(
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

export function getSpacesSpaceIdFoldersIdExpenseReportsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdExpenseReportsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdExpenseReportsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['expense-reports'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdExpenseReports<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdExpenseReportsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdExpenseReportsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['expense-reports'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdExpenseReports<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdExpenseReportsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey(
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

export function getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryOptions<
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
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['expense-reports'](params3)
        ['expense-proofs'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofs<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<
            typeof getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.spaces>['folders']>['expense-reports']
      >['expense-proofs']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdExpenseReportsExpenseReportIdExpenseProofsQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdInsuranceQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/insurance', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdInsuranceQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdInsuranceQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdInsuranceQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .insurance.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdInsurance<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdInsuranceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdInsuranceQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .insurance.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdInsuranceMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .insurance.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdInsurance<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['insurance']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdInsuranceMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdInvoicesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/invoices', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdFoldersIdInvoicesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdInvoicesQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdInvoicesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .invoices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdInvoices<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdInvoicesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdInvoices<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['invoices']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdInvoicesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdLegalEntityQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/legal-entity', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdLegalEntityQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdLegalEntityQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdLegalEntityQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['legal-entity'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdLegalEntity<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdLegalEntityQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['legal-entity']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdLegalEntityQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdLoanQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/loan', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdLoanQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdLoanQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdLoanQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .loan.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdLoan<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdLoanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdLoanQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .loan.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdLoanMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
      const { data, error } = await client.spaces(params).folders(params2).loan.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdLoan<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['loan']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdLoanMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdMessagesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/messages', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdFoldersIdMessagesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdMessagesQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdMessagesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .messages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdMessages<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdMessagesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdMessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdMessagesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey(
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

export function getSpacesSpaceIdFoldersIdMessagesMessageIdQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .messages(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdMessagesMessageId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdMessagesMessageIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdMessagesMessageIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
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
        .spaces(params)
        .folders(params2)
        .messages(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdMessagesMessageId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['messages']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdMessagesMessageIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey(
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

export function getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['nominative-social-declarations']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['nominative-social-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdNominativeSocialDeclarations<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['folders']
      >['nominative-social-declarations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdNominativeSocialDeclarationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdOtherTaxesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/other-taxes', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdFoldersIdOtherTaxesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdOtherTaxesQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdOtherTaxesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['other-taxes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdOtherTaxes<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdOtherTaxesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdOtherTaxesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['other-taxes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdOtherTaxes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['other-taxes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdOtherTaxesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdPasswordsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/passwords', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdPasswordsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdPasswordsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdPasswordsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .passwords.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdPasswords<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdPasswordsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdPasswordsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .passwords.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdPasswords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdPasswordsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey(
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

export function getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .passwords(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdPasswordsPasswordId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdPasswordsPasswordIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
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
        .spaces(params)
        .folders(params2)
        .passwords(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdPasswordsPasswordId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']>[0],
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
        .spaces(params)
        .folders(params2)
        .passwords(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdPasswordsPasswordId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['passwords']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdPasswordsPasswordIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdPayrollsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payrolls', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdFoldersIdPayrollsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdPayrollsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdPayrollsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .payrolls.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdPayrolls<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdPayrollsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdPayrollsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .payrolls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdPayrolls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdPayrollsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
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
        .spaces(params)
        .folders(params2)
        .payrolls(params3)
        ['nominative-social-declaration'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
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
        .spaces(params)
        .folders(params2)
        .payrolls(params3)
        ['nominative-social-declaration'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclaration<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['payrolls']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersIdPayrollsPayrollIdNominativeSocialDeclarationMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdPayslipsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/folders/{id}/payslips', params, params2, keyArgs] as const
}

export function getSpacesSpaceIdFoldersIdPayslipsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdPayslipsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdPayslipsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .payslips.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdPayslips<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdPayslipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdPayslipsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .payslips.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdPayslips<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['payslips']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdPayslipsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']>[0],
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
        .spaces(params)
        .folders(params2)
        .portfolio(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['portfolio']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdPortfolioPortfolioIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['professional-vehicle'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdProfessionalVehicle<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdProfessionalVehicleMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['professional-vehicle'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdProfessionalVehicle<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdProfessionalVehicleMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdProviderQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/provider', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdProviderQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdProviderQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdProviderQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .provider.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdProvider<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdProviderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdProviderQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .provider.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdProviderMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        .provider.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdProvider<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['provider']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdProviderMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/required-documents', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdRequiredDocumentsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['required-documents'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdRequiredDocuments<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdRequiredDocumentsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdRequiredDocumentsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['required-documents'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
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
        .spaces(params)
        .folders(params2)
        ['required-documents'](params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentid<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
        .spaces(params)
        .folders(params2)
        ['required-documents'](params3)
        .documents(params4)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
  >[0],
  params4: () => Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['required-documents']
    >['documents']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteSpacesSpaceIdFoldersIdRequiredDocumentsRequireddocumentidDocumentsDocumentIdMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2(), params3(), params4())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdSectionsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/sections', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdSectionsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdSectionsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdSectionsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        .sections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdSections<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdSectionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sections']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdSectionsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdSocialContractsQueryKey(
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

export function getSpacesSpaceIdFoldersIdSocialContractsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdSocialContractsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdSocialContractsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['social-contracts'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdSocialContracts<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdSocialContractsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-contracts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdSocialContractsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['social-contracts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdSocialContracts<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdSocialContractsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey(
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

export function getSpacesSpaceIdFoldersIdSocialDeclarationsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['social-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdSocialDeclarations<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdSocialDeclarationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-declarations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdSocialDeclarationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['social-declarations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdSocialDeclarations<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdSocialDeclarationsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdSocialRegimesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/folders/{id}/social-regimes', params, params2] as const
}

export function getSpacesSpaceIdFoldersIdSocialRegimesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdSocialRegimesQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdSocialRegimesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['social-regimes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdSocialRegimes<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdSocialRegimesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdSocialRegimesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['social-regimes'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdSocialRegimes<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdSocialRegimesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['social-regimes'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdSocialRegimes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['social-regimes']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdSocialRegimesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdSumInvoicesQueryKey(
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

export function getSpacesSpaceIdFoldersIdSumInvoicesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdSumInvoicesQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdSumInvoicesQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['sum-invoices'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdSumInvoices<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdSumInvoicesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['sum-invoices']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdSumInvoicesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['tax-contract'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdTaxContract<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdTaxContractMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['tax-contract'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdFoldersIdTaxContract<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>['tax-contract']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdFoldersIdTaxContractMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey(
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

export function getSpacesSpaceIdFoldersIdVatDeclarationsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)
        ['vat-declarations'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdVatDeclarations<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdFoldersIdVatDeclarationsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['folders']>['vat-declarations']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdVatDeclarationsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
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
        .spaces(params)
        .folders(params2)
        ['vat-declarations'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdVatDeclarations<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdVatDeclarationsMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdFoldersIdDocumentClassQueryKey(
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

export function getSpacesSpaceIdFoldersIdDocumentClassQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdFoldersIdDocumentClassQueryKey>
  >({
    queryKey: getSpacesSpaceIdFoldersIdDocumentClassQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .folders(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdFoldersIdDocumentClass<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdFoldersIdDocumentClassQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdFoldersIdDocumentClassQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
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
        .spaces(params)
        .folders(params2)(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdFoldersIdDocumentClassMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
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
        .spaces(params)
        .folders(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdFoldersIdDocumentClass<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.spaces>['folders']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['folders']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['folders']>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdFoldersIdDocumentClassMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdBanksQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/banks', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdBanksQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdBanksQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdBanksQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .banks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdBanks<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdBanksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdBanksQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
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
        .spaces(params)
        ['legal-entities'](params2)
        .banks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdLegalEntitiesIdBanks<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdBanksMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/banks/all', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdBanksAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .banks.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdBanksAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdBanksAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['banks']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdBanksAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdContractsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/contracts', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdContractsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractsQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdContractsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .contracts.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdContracts<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['contracts']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdContractsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey(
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

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.spaces>['legal-entities']
    >['contractual-relationships']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        ['contractual-relationships'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdContractualRelationships<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey(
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

export function getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.spaces>['legal-entities']
    >['contractual-relationships']['all']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        ['contractual-relationships'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.spaces>['legal-entities']
      >['contractual-relationships']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdContractualRelationshipsAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/customers', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .customers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdCustomers<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdCustomersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdCustomersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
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
        .spaces(params)
        ['legal-entities'](params2)
        .customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdLegalEntitiesIdCustomers<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdCustomersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/customers/all', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .customers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdCustomersAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['customers']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdCustomersAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/insurances', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdInsurancesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .insurances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdInsurances<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdInsurancesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdInsurancesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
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
        .spaces(params)
        ['legal-entities'](params2)
        .insurances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdLegalEntitiesIdInsurances<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdInsurancesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey(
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

export function getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .insurances.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdInsurancesAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['insurances']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdInsurancesAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdLoansQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/loans', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdLoansQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdLoansQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdLoansQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .loans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdLoans<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdLoansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdLoansQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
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
        .spaces(params)
        ['legal-entities'](params2)
        .loans.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdLegalEntitiesIdLoans<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdLoansMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/loans/all', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdLoansAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .loans.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdLoansAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdLoansAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['loans']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdLoansAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/providers', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdProviders<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdProvidersQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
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
        .spaces(params)
        ['legal-entities'](params2)
        .providers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdLegalEntitiesIdProviders<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdProvidersMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/legal-entities/{id}/providers/all', params, params2] as const
}

export function getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        .providers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdProvidersAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['providers']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdProvidersAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey(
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

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        ['social-regimes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdSocialRegimes<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdSocialRegimesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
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
        .spaces(params)
        ['legal-entities'](params2)
        ['social-regimes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdLegalEntitiesIdSocialRegimes<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdLegalEntitiesIdSocialRegimesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey(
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

export function getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['all']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['legal-entities'](params2)
        ['social-regimes'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLegalEntitiesIdSocialRegimesAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['legal-entities']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['legal-entities']>['social-regimes']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLegalEntitiesIdSocialRegimesAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLoansQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{spaceId}/loans', params] as const
}

export function getSpacesSpaceIdLoansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['loans']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLoansQueryKey>
  >({
    queryKey: getSpacesSpaceIdLoansQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .loans.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLoans<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdLoansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLoansQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdLoansAllQueryKey(params: Parameters<typeof client.spaces>[0]) {
  return ['spaces', '/spaces/{spaceId}/loans/all', params] as const
}

export function getSpacesSpaceIdLoansAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['loans']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdLoansAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdLoansAllQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .loans.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdLoansAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['loans']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdLoansAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['loans']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdLoansAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        ['call-for-document'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdPersonsIdCallForDocument<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdPersonsIdCallForDocumentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        ['call-for-document'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdPersonsIdCallForDocument<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdPersonsIdCallForDocumentMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdPersonsIdEmployeesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/employees', params, params2] as const
}

export function getSpacesSpaceIdPersonsIdEmployeesQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdPersonsIdEmployeesQueryKey>
  >({
    queryKey: getSpacesSpaceIdPersonsIdEmployeesQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .employees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdPersonsIdEmployees<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdPersonsIdEmployeesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdPersonsIdEmployeesQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        .employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdPersonsIdEmployees<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdPersonsIdEmployeesMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdPersonsIdEmployeesAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/employees/all', params, params2] as const
}

export function getSpacesSpaceIdPersonsIdEmployeesAllQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getSpacesSpaceIdPersonsIdEmployeesAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdPersonsIdEmployeesAllQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .employees.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdPersonsIdEmployeesAll<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdPersonsIdEmployeesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['employees']['all']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdPersonsIdEmployeesAllQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdPersonsIdExchangeQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/exchange', params, params2] as const
}

export function getSpacesSpaceIdPersonsIdExchangeQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdPersonsIdExchangeQueryKey>
  >({
    queryKey: getSpacesSpaceIdPersonsIdExchangeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .exchange.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdPersonsIdExchange<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdPersonsIdExchangeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['exchange']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdPersonsIdExchangeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdPersonsIdFollowUpsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/follow-ups', params, params2] as const
}

export function getSpacesSpaceIdPersonsIdFollowUpsQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdPersonsIdFollowUpsQueryKey>
  >({
    queryKey: getSpacesSpaceIdPersonsIdFollowUpsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        ['follow-ups'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdPersonsIdFollowUps<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdPersonsIdFollowUpsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['follow-ups']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdPersonsIdFollowUpsQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        ['guest-in-space'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdPersonsIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        ['guest-in-space'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdPersonsIdGuestInSpace<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        ['guest-in-space'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdPersonsIdGuestInSpace<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['guest-in-space']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdPersonsIdGuestInSpaceMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdPersonsIdInvitationQueryKey(
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
) {
  return ['spaces', '/spaces/{spaceId}/persons/{id}/invitation', params, params2] as const
}

export function getSpacesSpaceIdPersonsIdInvitationQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdPersonsIdInvitationQueryKey>
  >({
    queryKey: getSpacesSpaceIdPersonsIdInvitationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .invitation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdPersonsIdInvitation<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdPersonsIdInvitationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdPersonsIdInvitationQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        .invitation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdPersonsIdInvitationMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        .invitation.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSpacesSpaceIdPersonsIdInvitationMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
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
        .spaces(params)
        .persons(params2)
        .invitation.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdPersonsIdInvitation<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdPersonsIdInvitationMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']>[0],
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
        .spaces(params)
        .persons(params2)
        .invitation(params3)
        .send.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSpacesSpaceIdPersonsIdInvitationInvitationIdSend<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: () => Parameters<
    ReturnType<ReturnType<typeof client.spaces>['persons']>['invitation']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSpacesSpaceIdPersonsIdInvitationInvitationIdSendMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey(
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

export function getSpacesSpaceIdPersonsMemberIdFoldersIdQueryOptions<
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey>
  >({
    queryKey: getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .persons(params2)
        .folders(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdPersonsMemberIdFoldersId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getSpacesSpaceIdPersonsMemberIdFoldersIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdPersonsMemberIdFoldersIdQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<typeof client.spaces>[0],
  params2: Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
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
        .spaces(params)
        .persons(params2)
        .folders(params3)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSpacesSpaceIdPersonsMemberIdFoldersId<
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
  params: () => Parameters<typeof client.spaces>[0],
  params2: () => Parameters<ReturnType<typeof client.spaces>['persons']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.spaces>['persons']>['folders']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSpacesSpaceIdPersonsMemberIdFoldersIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2(), params3())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSpacesSpaceIdProvidersQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/providers', params, keyArgs] as const
}

export function getSpacesSpaceIdProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdProvidersQueryKey>
  >({
    queryKey: getSpacesSpaceIdProvidersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .providers.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdProviders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdProvidersQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdProvidersAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/providers/all', params, keyArgs] as const
}

export function getSpacesSpaceIdProvidersAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdProvidersAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdProvidersAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .providers.all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdProvidersAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['providers']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdProvidersAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['providers']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdProvidersAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdSearchQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/search', params, keyArgs] as const
}

export function getSpacesSpaceIdSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdSearchQueryKey>
  >({
    queryKey: getSpacesSpaceIdSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        .search.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdSearch<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['search']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['search']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdSearchQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdSocialRegimesQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/social-regimes', params, keyArgs] as const
}

export function getSpacesSpaceIdSocialRegimesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdSocialRegimesQueryKey>
  >({
    queryKey: getSpacesSpaceIdSocialRegimesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['social-regimes'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdSocialRegimes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdSocialRegimesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdSocialRegimesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdSocialRegimesAllQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/social-regimes/all', params, keyArgs] as const
}

export function getSpacesSpaceIdSocialRegimesAllQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdSocialRegimesAllQueryKey>
  >({
    queryKey: getSpacesSpaceIdSocialRegimesAllQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['social-regimes'].all.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdSocialRegimesAll<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdSocialRegimesAllQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['social-regimes']['all']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdSocialRegimesAllQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSpacesSpaceIdSpacesInvoicingsQueryKey(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['spaces', '/spaces/{spaceId}/spaces-invoicings', params, keyArgs] as const
}

export function getSpacesSpaceIdSpacesInvoicingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.spaces>[0],
  options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSpacesSpaceIdSpacesInvoicingsQueryKey>
  >({
    queryKey: getSpacesSpaceIdSpacesInvoicingsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .spaces(params)
        ['spaces-invoicings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSpacesSpaceIdSpacesInvoicings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.spaces>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSpacesSpaceIdSpacesInvoicingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.spaces>['spaces-invoicings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSpacesSpaceIdSpacesInvoicingsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}
