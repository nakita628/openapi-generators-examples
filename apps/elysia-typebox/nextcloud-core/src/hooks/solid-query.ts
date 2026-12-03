import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getIndexPhpKey() {
  return ['index.php'] as const
}

export function getOcsKey() {
  return ['ocs'] as const
}

export function getStatusPhpKey() {
  return ['status.php'] as const
}

export function getOcsV2PhpCoreGetapppasswordQueryKey() {
  return ['ocs', '/ocs/v2.php/core/getapppassword'] as const
}

export function getOcsV2PhpCoreGetapppasswordQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCoreGetapppasswordQueryKey>
  >({
    queryKey: getOcsV2PhpCoreGetapppasswordQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].core.getapppassword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCoreGetapppassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCoreGetapppasswordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpCoreGetapppasswordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDeleteOcsV2PhpCoreApppasswordMutationKey() {
  return ['ocs', '/ocs/v2.php/core/apppassword', 'DELETE'] as const
}

export function getDeleteOcsV2PhpCoreApppasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpCoreApppasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].core.apppassword.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpCoreApppassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>[1]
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
    const mutationDefaults = getDeleteOcsV2PhpCoreApppasswordMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCoreApppasswordRotateMutationKey() {
  return ['ocs', '/ocs/v2.php/core/apppassword/rotate', 'POST'] as const
}

export function getPostOcsV2PhpCoreApppasswordRotateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCoreApppasswordRotateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].core.apppassword.rotate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCoreApppasswordRotate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']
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
    const mutationDefaults = getPostOcsV2PhpCoreApppasswordRotateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPutOcsV2PhpCoreApppasswordConfirmMutationKey() {
  return ['ocs', '/ocs/v2.php/core/apppassword/confirm', 'PUT'] as const
}

export function getPutOcsV2PhpCoreApppasswordConfirmMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpCoreApppasswordConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].core.apppassword.confirm.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOcsV2PhpCoreApppasswordConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']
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
    const mutationDefaults = getPutOcsV2PhpCoreApppasswordConfirmMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpCoreGetapppasswordOnetimeQueryKey() {
  return ['ocs', '/ocs/v2.php/core/getapppassword-onetime'] as const
}

export function getOcsV2PhpCoreGetapppasswordOnetimeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCoreGetapppasswordOnetimeQueryKey>
  >({
    queryKey: getOcsV2PhpCoreGetapppasswordOnetimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].core['getapppassword-onetime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCoreGetapppasswordOnetime<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCoreGetapppasswordOnetimeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpCoreGetapppasswordOnetimeQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpCoreAutocompleteGetQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/autocomplete/get', keyArgs] as const
}

export function getOcsV2PhpCoreAutocompleteGetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCoreAutocompleteGetQueryKey>
  >({
    queryKey: getOcsV2PhpCoreAutocompleteGetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].core.autocomplete.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCoreAutocompleteGet<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCoreAutocompleteGetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpCoreAutocompleteGetQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
) {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/{collectionId}', params] as const
}

export function getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey>
  >({
    queryKey: getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].collaboration.resources
        .collections(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPutOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationKey() {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/{collectionId}', 'PUT'] as const
}

export function getPutOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['put']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].collaboration.resources
        .collections(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['put']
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
      getPutOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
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

export function getPostOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationKey() {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/{collectionId}', 'POST'] as const
}

export function getPostOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].collaboration.resources
        .collections(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
      getPostOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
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

export function getDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
    'DELETE',
  ] as const
}

export function getDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].collaboration.resources
        .collections(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']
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
      getDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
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

export function getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey(
  params: Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
  >[0],
) {
  return ['ocs', '/ocs/v2.php/collaboration/resources/collections/search/{filter}', params] as const
}

export function getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
  >[0],
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey>
  >({
    queryKey: getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].collaboration.resources.collections
        .search(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCollaborationResourcesCollectionsSearchFilter<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/{resourceType}/{resourceId}',
    params,
    params2,
  ] as const
}

export function getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey>
  >({
    queryKey: getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].collaboration
        .resources(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCollaborationResourcesResourceTypeResourceId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/{baseResourceType}/{baseResourceId}',
    'POST',
  ] as const
}

export function getPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['post']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].collaboration
        .resources(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
              >['post']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>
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
      getPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdMutationOptions<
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

export function getOcsV2PhpHovercardV1UserIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0],
) {
  return ['ocs', '/ocs/v2.php/hovercard/v1/{userId}', params] as const
}

export function getOcsV2PhpHovercardV1UserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0],
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpHovercardV1UserIdQueryKey>
  >({
    queryKey: getOcsV2PhpHovercardV1UserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].hovercard
        .v1(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpHovercardV1UserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpHovercardV1UserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpHovercardV1UserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpCoreNavigationAppsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/navigation/apps', keyArgs] as const
}

export function getOcsV2PhpCoreNavigationAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCoreNavigationAppsQueryKey>
  >({
    queryKey: getOcsV2PhpCoreNavigationAppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].core.navigation.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCoreNavigationApps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCoreNavigationAppsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpCoreNavigationAppsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOcsV2PhpCoreNavigationSettingsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/navigation/settings', keyArgs] as const
}

export function getOcsV2PhpCoreNavigationSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCoreNavigationSettingsQueryKey>
  >({
    queryKey: getOcsV2PhpCoreNavigationSettingsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].core.navigation.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCoreNavigationSettings<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCoreNavigationSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpCoreNavigationSettingsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpCloudCapabilitiesQueryKey() {
  return ['ocs', '/ocs/v2.php/cloud/capabilities'] as const
}

export function getOcsV2PhpCloudCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpCloudCapabilitiesQueryKey>
  >({
    queryKey: getOcsV2PhpCloudCapabilitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].cloud.capabilities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpCloudCapabilities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpCloudCapabilitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpCloudCapabilitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOcsV2PhpProfileTargetUserIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
) {
  return ['ocs', '/ocs/v2.php/profile/{targetUserId}', params] as const
}

export function getOcsV2PhpProfileTargetUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpProfileTargetUserIdQueryKey>
  >({
    queryKey: getOcsV2PhpProfileTargetUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php']
        .profile(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpProfileTargetUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpProfileTargetUserIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpProfileTargetUserIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutOcsV2PhpProfileTargetUserIdMutationKey() {
  return ['ocs', '/ocs/v2.php/profile/{targetUserId}', 'PUT'] as const
}

export function getPutOcsV2PhpProfileTargetUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['profile']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[0]
      options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpProfileTargetUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].profile(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOcsV2PhpProfileTargetUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['profile']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[0]
            options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>[1]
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
    const mutationDefaults = getPutOcsV2PhpProfileTargetUserIdMutationOptions<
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

export function getPostOcsV2PhpReferencesExtractMutationKey() {
  return ['ocs', '/ocs/v2.php/references/extract', 'POST'] as const
}

export function getPostOcsV2PhpReferencesExtractMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpReferencesExtractMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].references.extract.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpReferencesExtract<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['references']['extract']['post']>[1]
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
    const mutationDefaults = getPostOcsV2PhpReferencesExtractMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpReferencesExtractPublicMutationKey() {
  return ['ocs', '/ocs/v2.php/references/extractPublic', 'POST'] as const
}

export function getPostOcsV2PhpReferencesExtractPublicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpReferencesExtractPublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].references.extractPublic.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpReferencesExtractPublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['references']['extractPublic']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['references']['extractPublic']['post']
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
    const mutationDefaults = getPostOcsV2PhpReferencesExtractPublicMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpReferencesResolveQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/references/resolve', keyArgs] as const
}

export function getOcsV2PhpReferencesResolveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpReferencesResolveQueryKey>
  >({
    queryKey: getOcsV2PhpReferencesResolveQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].references.resolve.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpReferencesResolve<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpReferencesResolveQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpReferencesResolveQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOcsV2PhpReferencesResolveMutationKey() {
  return ['ocs', '/ocs/v2.php/references/resolve', 'POST'] as const
}

export function getPostOcsV2PhpReferencesResolveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpReferencesResolveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].references.resolve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpReferencesResolve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['post']>[1]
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
    const mutationDefaults = getPostOcsV2PhpReferencesResolveMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpReferencesResolvePublicQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/references/resolvePublic', keyArgs] as const
}

export function getOcsV2PhpReferencesResolvePublicQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpReferencesResolvePublicQueryKey>
  >({
    queryKey: getOcsV2PhpReferencesResolvePublicQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].references.resolvePublic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpReferencesResolvePublic<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpReferencesResolvePublicQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpReferencesResolvePublicQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpReferencesResolvePublicMutationKey() {
  return ['ocs', '/ocs/v2.php/references/resolvePublic', 'POST'] as const
}

export function getPostOcsV2PhpReferencesResolvePublicMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpReferencesResolvePublicMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].references.resolvePublic.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpReferencesResolvePublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['references']['resolvePublic']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['references']['resolvePublic']['post']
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
    const mutationDefaults = getPostOcsV2PhpReferencesResolvePublicMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpReferencesProvidersQueryKey() {
  return ['ocs', '/ocs/v2.php/references/providers'] as const
}

export function getOcsV2PhpReferencesProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['references']['providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpReferencesProvidersQueryKey>
  >({
    queryKey: getOcsV2PhpReferencesProvidersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].references.providers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpReferencesProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpReferencesProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['references']['providers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpReferencesProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPutOcsV2PhpReferencesProviderProviderIdMutationKey() {
  return ['ocs', '/ocs/v2.php/references/provider/{providerId}', 'PUT'] as const
}

export function getPutOcsV2PhpReferencesProviderProviderIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['references']['provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOcsV2PhpReferencesProviderProviderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].references
        .provider(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutOcsV2PhpReferencesProviderProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['references']['provider']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']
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
    const mutationDefaults = getPutOcsV2PhpReferencesProviderProviderIdMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasktypesQueryKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasktypes'] as const
}

export function getOcsV2PhpTaskprocessingTasktypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasktypesQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasktypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasktypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasktypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasktypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasktypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpTaskprocessingScheduleMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/schedule', 'POST'] as const
}

export function getPostOcsV2PhpTaskprocessingScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']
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
    const mutationDefaults = getPostOcsV2PhpTaskprocessingScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpTaskprocessingTaskIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/task/{id}', params] as const
}

export function getOcsV2PhpTaskprocessingTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTaskIdQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .task(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOcsV2PhpTaskprocessingTaskIdMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/task/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpTaskprocessingTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpTaskprocessingTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .task(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpTaskprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']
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
    const mutationDefaults = getDeleteOcsV2PhpTaskprocessingTaskIdMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks/app/{appId}', params, keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksAppAppIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks
        .app(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksAppAppId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksAppAppIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTaskprocessingTasksQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpTaskprocessingTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks/{taskId}/file/{fileId}',
    params,
    params2,
  ] as const
}

export function getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
  >[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks(params)
        .file(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksTaskIdFileFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpTaskprocessingTasksTaskIdCancelMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks/{taskId}/cancel', 'POST'] as const
}

export function getPostOcsV2PhpTaskprocessingTasksTaskIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingTasksTaskIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
                >['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['cancel']['post']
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
    const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksTaskIdCancelMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks/{taskId}/queue_position', params] as const
}

export function getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
        >['queue_position']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
        >['queue_position']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['queue_position']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
          >['queue_position']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks(params)
        .queue_position.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksTaskIdQueuePosition<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
        >['queue_position']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
        >['queue_position']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks']
                >['queue_position']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['queue_position']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTeamsTeamIdResourcesQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']>[0],
) {
  return ['ocs', '/ocs/v2.php/teams/{teamId}/resources', params] as const
}

export function getOcsV2PhpTeamsTeamIdResourcesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']>[0],
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTeamsTeamIdResourcesQueryKey>
  >({
    queryKey: getOcsV2PhpTeamsTeamIdResourcesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php']
        .teams(params)
        .resources.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTeamsTeamIdResources<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['teams']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTeamsTeamIdResourcesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTeamsTeamIdResourcesQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0],
) {
  return ['ocs', '/ocs/v2.php/teams/resources/{providerId}/{resourceId}', params, params2] as const
}

export function getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey>
  >({
    queryKey: getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].teams
        .resources(params)(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTeamsResourcesProviderIdResourceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0],
  params2: () => Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTextprocessingTasktypesQueryKey() {
  return ['ocs', '/ocs/v2.php/textprocessing/tasktypes'] as const
}

export function getOcsV2PhpTextprocessingTasktypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTextprocessingTasktypesQueryKey>
  >({
    queryKey: getOcsV2PhpTextprocessingTasktypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing.tasktypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTextprocessingTasktypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTextprocessingTasktypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTextprocessingTasktypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpTextprocessingScheduleMutationKey() {
  return ['ocs', '/ocs/v2.php/textprocessing/schedule', 'POST'] as const
}

export function getPostOcsV2PhpTextprocessingScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTextprocessingScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTextprocessingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']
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
    const mutationDefaults = getPostOcsV2PhpTextprocessingScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpTextprocessingTaskIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/textprocessing/task/{id}', params] as const
}

export function getOcsV2PhpTextprocessingTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTextprocessingTaskIdQueryKey>
  >({
    queryKey: getOcsV2PhpTextprocessingTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing
        .task(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTextprocessingTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTextprocessingTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTextprocessingTaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOcsV2PhpTextprocessingTaskIdMutationKey() {
  return ['ocs', '/ocs/v2.php/textprocessing/task/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpTextprocessingTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpTextprocessingTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing
        .task(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpTextprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']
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
    const mutationDefaults = getDeleteOcsV2PhpTextprocessingTaskIdMutationOptions<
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

export function getOcsV2PhpTextprocessingTasksAppAppIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/textprocessing/tasks/app/{appId}', params, keyArgs] as const
}

export function getOcsV2PhpTextprocessingTasksAppAppIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTextprocessingTasksAppAppIdQueryKey>
  >({
    queryKey: getOcsV2PhpTextprocessingTasksAppAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing.tasks
        .app(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTextprocessingTasksAppAppId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTextprocessingTasksAppAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTextprocessingTasksAppAppIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpText2imageIsAvailableQueryKey() {
  return ['ocs', '/ocs/v2.php/text2image/is_available'] as const
}

export function getOcsV2PhpText2imageIsAvailableQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpText2imageIsAvailableQueryKey>
  >({
    queryKey: getOcsV2PhpText2imageIsAvailableQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].text2image.is_available.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpText2imageIsAvailable<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpText2imageIsAvailableQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpText2imageIsAvailableQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpText2imageScheduleMutationKey() {
  return ['ocs', '/ocs/v2.php/text2image/schedule', 'POST'] as const
}

export function getPostOcsV2PhpText2imageScheduleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpText2imageScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].text2image.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpText2imageSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>[1]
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
    const mutationDefaults = getPostOcsV2PhpText2imageScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpText2imageTaskIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/text2image/task/{id}', params] as const
}

export function getOcsV2PhpText2imageTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpText2imageTaskIdQueryKey>
  >({
    queryKey: getOcsV2PhpText2imageTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].text2image
        .task(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpText2imageTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpText2imageTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpText2imageTaskIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOcsV2PhpText2imageTaskIdMutationKey() {
  return ['ocs', '/ocs/v2.php/text2image/task/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpText2imageTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpText2imageTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].text2image
        .task(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpText2imageTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']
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
    const mutationDefaults = getDeleteOcsV2PhpText2imageTaskIdMutationOptions<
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

export function getOcsV2PhpText2imageTaskIdImageIndexQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0],
) {
  return ['ocs', '/ocs/v2.php/text2image/task/{id}/image/{index}', params, params2] as const
}

export function getOcsV2PhpText2imageTaskIdImageIndexQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  params2: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0],
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpText2imageTaskIdImageIndexQueryKey>
  >({
    queryKey: getOcsV2PhpText2imageTaskIdImageIndexQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].text2image
        .task(params)
        .image(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpText2imageTaskIdImageIndex<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpText2imageTaskIdImageIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpText2imageTaskIdImageIndexQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpText2imageTasksAppAppIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/text2image/tasks/app/{appId}', params, keyArgs] as const
}

export function getOcsV2PhpText2imageTasksAppAppIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpText2imageTasksAppAppIdQueryKey>
  >({
    queryKey: getOcsV2PhpText2imageTasksAppAppIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].text2image.tasks
        .app(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpText2imageTasksAppAppId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpText2imageTasksAppAppIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpText2imageTasksAppAppIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTranslationLanguagesQueryKey() {
  return ['ocs', '/ocs/v2.php/translation/languages'] as const
}

export function getOcsV2PhpTranslationLanguagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['translation']['languages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTranslationLanguagesQueryKey>
  >({
    queryKey: getOcsV2PhpTranslationLanguagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].translation.languages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTranslationLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTranslationLanguagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['translation']['languages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTranslationLanguagesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpTranslationTranslateMutationKey() {
  return ['ocs', '/ocs/v2.php/translation/translate', 'POST'] as const
}

export function getPostOcsV2PhpTranslationTranslateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTranslationTranslateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].translation.translate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTranslationTranslate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['translation']['translate']['post']>[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['translation']['translate']['post']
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
    const mutationDefaults = getPostOcsV2PhpTranslationTranslateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpSearchProvidersQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/search/providers', keyArgs] as const
}

export function getOcsV2PhpSearchProvidersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpSearchProvidersQueryKey>
  >({
    queryKey: getOcsV2PhpSearchProvidersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].search.providers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpSearchProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpSearchProvidersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpSearchProvidersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOcsV2PhpSearchProvidersProviderIdSearchQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/search/providers/{providerId}/search', params, keyArgs] as const
}

export function getOcsV2PhpSearchProvidersProviderIdSearchQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpSearchProvidersProviderIdSearchQueryKey>
  >({
    queryKey: getOcsV2PhpSearchProvidersProviderIdSearchQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].search
        .providers(params)
        .search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpSearchProvidersProviderIdSearch<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpSearchProvidersProviderIdSearchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpSearchProvidersProviderIdSearchQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAvatarUserIdSizeDarkQueryKey(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/avatar/{userId}/{size}/dark', params, params2, keyArgs] as const
}

export function getIndexPhpAvatarUserIdSizeDarkQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAvatarUserIdSizeDarkQueryKey>
  >({
    queryKey: getIndexPhpAvatarUserIdSizeDarkQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php']
        .avatar(params)(params2)
        .dark.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAvatarUserIdSizeDark<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAvatarUserIdSizeDarkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAvatarUserIdSizeDarkQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAvatarUserIdSizeQueryKey(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/avatar/{userId}/{size}', params, params2, keyArgs] as const
}

export function getIndexPhpAvatarUserIdSizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAvatarUserIdSizeQueryKey>
  >({
    queryKey: getIndexPhpAvatarUserIdSizeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php']
        .avatar(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAvatarUserIdSize<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['avatar']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAvatarUserIdSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAvatarUserIdSizeQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpCsrftokenQueryKey() {
  return ['index.php', '/index.php/csrftoken'] as const
}

export function getIndexPhpCsrftokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['index.php']['csrftoken']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpCsrftokenQueryKey>
  >({
    queryKey: getIndexPhpCsrftokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].csrftoken.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpCsrftoken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpCsrftokenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['csrftoken']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexPhpCsrftokenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostIndexPhpLoginV2PollMutationKey() {
  return ['index.php', '/index.php/login/v2/poll', 'POST'] as const
}

export function getPostIndexPhpLoginV2PollMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpLoginV2PollMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].login.v2.poll.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpLoginV2Poll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['login']['v2']['poll']['post']>[1]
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
    const mutationDefaults = getPostIndexPhpLoginV2PollMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIndexPhpLoginV2MutationKey() {
  return ['index.php', '/index.php/login/v2', 'POST'] as const
}

export function getPostIndexPhpLoginV2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpLoginV2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].login.v2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpLoginV2<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['login']['v2']['post']>[1]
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
    const mutationDefaults = getPostIndexPhpLoginV2MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIndexPhpAvatarGuestGuestNameSizeQueryKey(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'index.php',
    '/index.php/avatar/guest/{guestName}/{size}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getIndexPhpAvatarGuestGuestNameSizeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAvatarGuestGuestNameSizeQueryKey>
  >({
    queryKey: getIndexPhpAvatarGuestGuestNameSizeQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].avatar
        .guest(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAvatarGuestGuestNameSize<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAvatarGuestGuestNameSizeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAvatarGuestGuestNameSizeQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
) {
  return ['index.php', '/index.php/avatar/guest/{guestName}/{size}/dark', params, params2] as const
}

export function getIndexPhpAvatarGuestGuestNameSizeDarkQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey>
  >({
    queryKey: getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].avatar
        .guest(params)(params2)
        .dark.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpAvatarGuestGuestNameSizeDark<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['avatar']['guest']>[0],
  params2: () => Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['index.php']['avatar']['guest']>
                >['dark']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpAvatarGuestGuestNameSizeDarkQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostIndexPhpLoginConfirmMutationKey() {
  return ['index.php', '/index.php/login/confirm', 'POST'] as const
}

export function getPostIndexPhpLoginConfirmMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpLoginConfirmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].login.confirm.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpLoginConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['login']['confirm']['post']>[1]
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
    const mutationDefaults = getPostIndexPhpLoginConfirmMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getIndexPhpOcmProviderQueryKey() {
  return ['index.php', '/index.php/ocm-provider'] as const
}

export function getIndexPhpOcmProviderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['index.php']['ocm-provider']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpOcmProviderQueryKey>
  >({
    queryKey: getIndexPhpOcmProviderQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php']['ocm-provider'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpOcmProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpOcmProviderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['ocm-provider']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexPhpOcmProviderQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIndexPhpCorePreviewPngQueryKey(
  options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/preview.png', keyArgs] as const
}

export function getIndexPhpCorePreviewPngQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpCorePreviewPngQueryKey>
  >({
    queryKey: getIndexPhpCorePreviewPngQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].core['preview.png'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpCorePreviewPng<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpCorePreviewPngQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexPhpCorePreviewPngQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIndexPhpCorePreviewQueryKey(
  options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/preview', keyArgs] as const
}

export function getIndexPhpCorePreviewQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpCorePreviewQueryKey>
  >({
    queryKey: getIndexPhpCorePreviewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].core.preview.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpCorePreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpCorePreviewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getIndexPhpCorePreviewQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIndexPhpCoreMimeiconQueryKey(
  options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/mimeicon', keyArgs] as const
}

export function getIndexPhpCoreMimeiconQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpCoreMimeiconQueryKey>
  >({
    queryKey: getIndexPhpCoreMimeiconQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].core.mimeicon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpCoreMimeicon<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpCoreMimeiconQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexPhpCoreMimeiconQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIndexPhpCoreReferencesPreviewReferenceIdQueryKey(
  params: Parameters<(typeof client)['index.php']['core']['references']['preview']>[0],
) {
  return ['index.php', '/index.php/core/references/preview/{referenceId}', params] as const
}

export function getIndexPhpCoreReferencesPreviewReferenceIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['index.php']['core']['references']['preview']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexPhpCoreReferencesPreviewReferenceIdQueryKey>
  >({
    queryKey: getIndexPhpCoreReferencesPreviewReferenceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['index.php'].core.references
        .preview(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndexPhpCoreReferencesPreviewReferenceId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['index.php']['core']['references']['preview']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIndexPhpCoreReferencesPreviewReferenceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIndexPhpCoreReferencesPreviewReferenceIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostIndexPhpCoreWipeCheckMutationKey() {
  return ['index.php', '/index.php/core/wipe/check', 'POST'] as const
}

export function getPostIndexPhpCoreWipeCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpCoreWipeCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].core.wipe.check.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpCoreWipeCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['core']['wipe']['check']['post']>[1]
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
    const mutationDefaults = getPostIndexPhpCoreWipeCheckMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostIndexPhpCoreWipeSuccessMutationKey() {
  return ['index.php', '/index.php/core/wipe/success', 'POST'] as const
}

export function getPostIndexPhpCoreWipeSuccessMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[0]
      options?: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexPhpCoreWipeSuccessMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['index.php'].core.wipe.success.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostIndexPhpCoreWipeSuccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[0]
            options?: Parameters<(typeof client)['index.php']['core']['wipe']['success']['post']>[1]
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
    const mutationDefaults = getPostIndexPhpCoreWipeSuccessMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getStatusPhpQueryKey() {
  return ['status.php', '/status.php'] as const
}

export function getStatusPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['status.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['status.php']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['status.php']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['status.php']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusPhpQueryKey>
  >({
    queryKey: getStatusPhpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['status.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createStatusPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['status.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['status.php']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['status.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getStatusPhpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['status.php']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStatusPhpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes'] as const
}

export function getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].taskprocessing.tasks_consumer.tasktypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksConsumerTasktypes<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpTaskprocessingTasksConsumerScheduleMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/schedule', 'POST'] as const
}

export function getPostOcsV2PhpTaskprocessingTasksConsumerScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
      >[0]
      options: Parameters<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingTasksConsumerScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].taskprocessing.tasks_consumer.schedule.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingTasksConsumerSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
            >[0]
            options: Parameters<
              (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['schedule']['post']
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
    const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksConsumerScheduleMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0],
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/task/{id}', params] as const
}

export function getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0],
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
        .task(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksConsumerTaskId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getDeleteOcsV2PhpTaskprocessingTasksConsumerTaskIdMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/task/{id}', 'DELETE'] as const
}

export function getDeleteOcsV2PhpTaskprocessingTasksConsumerTaskIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOcsV2PhpTaskprocessingTasksConsumerTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
        .task(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteOcsV2PhpTaskprocessingTasksConsumerTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']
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
    const mutationDefaults = getDeleteOcsV2PhpTaskprocessingTasksConsumerTaskIdMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
  >[0],
) {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file/{fileId}',
    params,
    params2,
  ] as const
}

export function getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  params2: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks_provider(params)
        .file(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
  >[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<
                    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
                  >['file']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
      >['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdFileMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file', 'POST'] as const
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['file']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['file']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['file']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['file']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingTasksProviderTaskIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks_provider(params)
        .file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingTasksProviderTaskIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['file']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
                >['file']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['file']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['file']['post']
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
    const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksProviderTaskIdFileMutationOptions<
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

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgressMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/progress', 'POST'] as const
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['progress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['progress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['progress']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['progress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks_provider(params)
        .progress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['progress']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
                >['progress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['progress']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['progress']['post']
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
      getPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgressMutationOptions<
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

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdResultMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/result', 'POST'] as const
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['result']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['result']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['result']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['result']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingTasksProviderTaskIdResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks_provider(params)
        .result.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingTasksProviderTaskIdResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['result']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
                >['result']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['result']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['result']['post']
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
    const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksProviderTaskIdResultMutationOptions<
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

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultMutationKey() {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/stream-result',
    'POST',
  ] as const
}

export function getPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['stream-result']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
          >['stream-result']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['stream-result']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['stream-result']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks_provider(params)
        ['stream-result'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
        >['stream-result']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
                >['stream-result']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['stream-result']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']
              >['stream-result']['post']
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
      getPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultMutationOptions<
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

export function getPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelMutationKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/tasks/{taskId}/cancel', 'POST'] as const
}

export function getPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
          >['cancel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
        >['cancel']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
        >['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
        .tasks(params)
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
        >['cancel']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
                >['cancel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
              >['cancel']['post']
            >[0]
            options: Parameters<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']
              >['cancel']['post']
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
      getPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksProviderNextQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/next', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksProviderNextQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderNextQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksProviderNextQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_provider.next.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksProviderNext<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderNextQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksProviderNextQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/next_batch', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].taskprocessing.tasks_provider.next_batch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingTasksProviderNextBatch<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
      >
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTaskprocessingQueueStatsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/queue_stats', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingQueueStatsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTaskprocessingQueueStatsQueryKey>
  >({
    queryKey: getOcsV2PhpTaskprocessingQueueStatsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.queue_stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTaskprocessingQueueStats<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTaskprocessingQueueStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getOcsV2PhpTaskprocessingQueueStatsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getOcsV2PhpTwofactorStateQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/twofactor/state', keyArgs] as const
}

export function getOcsV2PhpTwofactorStateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOcsV2PhpTwofactorStateQueryKey>
  >({
    queryKey: getOcsV2PhpTwofactorStateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ocs['v2.php'].twofactor.state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createOcsV2PhpTwofactorState<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOcsV2PhpTwofactorStateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getOcsV2PhpTwofactorStateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostOcsV2PhpTwofactorEnableMutationKey() {
  return ['ocs', '/ocs/v2.php/twofactor/enable', 'POST'] as const
}

export function getPostOcsV2PhpTwofactorEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTwofactorEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].twofactor.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTwofactorEnable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>[1]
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
    const mutationDefaults = getPostOcsV2PhpTwofactorEnableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostOcsV2PhpTwofactorDisableMutationKey() {
  return ['ocs', '/ocs/v2.php/twofactor/disable', 'POST'] as const
}

export function getPostOcsV2PhpTwofactorDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[0]
      options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOcsV2PhpTwofactorDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.ocs['v2.php'].twofactor.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostOcsV2PhpTwofactorDisable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[0]
            options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>[1]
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
    const mutationDefaults = getPostOcsV2PhpTwofactorDisableMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
