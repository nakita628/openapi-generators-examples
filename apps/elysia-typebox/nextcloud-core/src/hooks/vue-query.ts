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

export function getOcsV2PhpCoreGetapppasswordQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCoreGetapppasswordQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].core.getapppassword.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCoreGetapppassword<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCoreGetapppasswordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCoreGetapppasswordQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].core.getapppassword.get({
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

export function useDeleteOcsV2PhpCoreApppassword<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpCoreApppasswordMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOcsV2PhpCoreApppasswordRotate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['rotate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpCoreApppasswordRotateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePutOcsV2PhpCoreApppasswordConfirm<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['core']['apppassword']['confirm']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpCoreApppasswordConfirmMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpCoreGetapppasswordOnetimeQueryKey() {
  return ['ocs', '/ocs/v2.php/core/getapppassword-onetime'] as const
}

export function getOcsV2PhpCoreGetapppasswordOnetimeQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCoreGetapppasswordOnetimeQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].core['getapppassword-onetime'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCoreGetapppasswordOnetime<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCoreGetapppasswordOnetimeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['getapppassword-onetime']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCoreGetapppasswordOnetimeQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].core['getapppassword-onetime'].get({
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

export function getOcsV2PhpCoreAutocompleteGetQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/autocomplete/get', keyArgs] as const
}

export function getOcsV2PhpCoreAutocompleteGetQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCoreAutocompleteGetQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].core.autocomplete.get.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCoreAutocompleteGet<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCoreAutocompleteGetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['autocomplete']['get']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCoreAutocompleteGetQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].core.autocomplete.get.get({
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

export function getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/collections/{collectionId}',
    toValue(params),
  ] as const
}

export function getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].collaboration.resources
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCollaborationResourcesCollectionsCollectionId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpCollaborationResourcesCollectionsCollectionIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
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
        .collections(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpCollaborationResourcesCollectionsCollectionId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPutOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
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
        .collections(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCollaborationResourcesCollectionsCollectionId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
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
        .collections(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']['collections']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getDeleteOcsV2PhpCollaborationResourcesCollectionsCollectionIdMutationOptions<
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

export function getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
    >[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/collections/search/{filter}',
    toValue(params),
  ] as const
}

export function getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].collaboration.resources.collections
        .search(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCollaborationResourcesCollectionsSearchFilter<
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
  params: MaybeRefOrGetter<
    Parameters<
      (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.ocs)['v2.php']['collaboration']['resources']['collections']['search']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpCollaborationResourcesCollectionsSearchFilterQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].collaboration.resources.collections
          .search(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/collaboration/resources/{resourceType}/{resourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].collaboration
        .resources(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCollaborationResourcesResourceTypeResourceId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpCollaborationResourcesResourceTypeResourceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].collaboration
          .resources(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0]
  >,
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
        .resources(toValue(params))(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['collaboration']['resources']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['collaboration']['resources']>>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostOcsV2PhpCollaborationResourcesBaseResourceTypeBaseResourceIdMutationOptions<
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

export function getOcsV2PhpHovercardV1UserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/hovercard/v1/{userId}', toValue(params)] as const
}

export function getOcsV2PhpHovercardV1UserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0]>,
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpHovercardV1UserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].hovercard
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpHovercardV1UserId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['hovercard']['v1']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpHovercardV1UserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['hovercard']['v1']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpHovercardV1UserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].hovercard
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpCoreNavigationAppsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/navigation/apps', keyArgs] as const
}

export function getOcsV2PhpCoreNavigationAppsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCoreNavigationAppsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].core.navigation.apps.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCoreNavigationApps<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCoreNavigationAppsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCoreNavigationAppsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].core.navigation.apps.get({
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

export function getOcsV2PhpCoreNavigationSettingsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/core/navigation/settings', keyArgs] as const
}

export function getOcsV2PhpCoreNavigationSettingsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCoreNavigationSettingsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].core.navigation.settings.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCoreNavigationSettings<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCoreNavigationSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['core']['navigation']['settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCoreNavigationSettingsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].core.navigation.settings.get({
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

export function getOcsV2PhpCloudCapabilitiesQueryKey() {
  return ['ocs', '/ocs/v2.php/cloud/capabilities'] as const
}

export function getOcsV2PhpCloudCapabilitiesQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpCloudCapabilitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].cloud.capabilities.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpCloudCapabilities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpCloudCapabilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['cloud']['capabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpCloudCapabilitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].cloud.capabilities.get({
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

export function getOcsV2PhpProfileTargetUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['profile']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/profile/{targetUserId}', toValue(params)] as const
}

export function getOcsV2PhpProfileTargetUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['profile']>[0]>,
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpProfileTargetUserIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php']
        .profile(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpProfileTargetUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['profile']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpProfileTargetUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['profile']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpProfileTargetUserIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php']
          .profile(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['profile']>[0]>) {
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
      const { data, error } = await client.ocs['v2.php'].profile(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpProfileTargetUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ocs)['v2.php']['profile']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['profile']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpProfileTargetUserIdMutationOptions<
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

export function usePostOcsV2PhpReferencesExtract<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['extract']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpReferencesExtractMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOcsV2PhpReferencesExtractPublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['extractPublic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpReferencesExtractPublicMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpReferencesResolveQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/references/resolve', keyArgs] as const
}

export function getOcsV2PhpReferencesResolveQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpReferencesResolveQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].references.resolve.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpReferencesResolve<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpReferencesResolveQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['references']['resolve']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpReferencesResolveQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].references.resolve.get({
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

export function usePostOcsV2PhpReferencesResolve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['resolve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpReferencesResolveMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpReferencesResolvePublicQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/references/resolvePublic', keyArgs] as const
}

export function getOcsV2PhpReferencesResolvePublicQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpReferencesResolvePublicQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].references.resolvePublic.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpReferencesResolvePublic<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpReferencesResolvePublicQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['references']['resolvePublic']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpReferencesResolvePublicQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].references.resolvePublic.get({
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

export function usePostOcsV2PhpReferencesResolvePublic<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['references']['resolvePublic']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpReferencesResolvePublicMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpReferencesProvidersQueryKey() {
  return ['ocs', '/ocs/v2.php/references/providers'] as const
}

export function getOcsV2PhpReferencesProvidersQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['references']['providers']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpReferencesProvidersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].references.providers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpReferencesProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['references']['providers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpReferencesProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['references']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpReferencesProvidersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].references.providers.get({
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
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['references']['provider']>[0]>,
) {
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
        .provider(toValue(params))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOcsV2PhpReferencesProviderProviderId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['references']['provider']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['references']['provider']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOcsV2PhpReferencesProviderProviderIdMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasktypesQueryKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasktypes'] as const
}

export function getOcsV2PhpTaskprocessingTasktypesQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpTaskprocessingTasktypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasktypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasktypes<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingTasktypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasktypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTaskprocessingTasktypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasktypes.get({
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

export function usePostOcsV2PhpTaskprocessingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTaskprocessingScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpTaskprocessingTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/task/{id}', toValue(params)] as const
}

export function getOcsV2PhpTaskprocessingTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpTaskprocessingTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .task(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTaskId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpTaskprocessingTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0]>,
) {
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
        .task(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpTaskprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['task']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpTaskprocessingTaskIdMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks/app/{appId}', toValue(params), keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksAppAppIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks
        .app(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksAppAppId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['app']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpTaskprocessingTasksAppAppIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks
          .app(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpTaskprocessingTasksQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpTaskprocessingTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTaskprocessingTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks.get({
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

export function getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']>[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks/{taskId}/file/{fileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks(toValue(params))
        .file(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksTaskIdFileFileId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['file']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpTaskprocessingTasksTaskIdFileFileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks(toValue(params))
          .file(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
) {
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
        .tasks(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpTaskprocessingTasksTaskIdCancel<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksTaskIdCancelMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
) {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks/{taskId}/queue_position',
    toValue(params),
  ] as const
}

export function getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['queue_position']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks(toValue(params))
        .queue_position.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksTaskIdQueuePosition<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks']>['queue_position']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpTaskprocessingTasksTaskIdQueuePositionQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks(toValue(params))
          .queue_position.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpTeamsTeamIdResourcesQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['teams']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/teams/{teamId}/resources', toValue(params)] as const
}

export function getOcsV2PhpTeamsTeamIdResourcesQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['teams']>[0]>,
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpTeamsTeamIdResourcesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php']
        .teams(toValue(params))
        .resources.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTeamsTeamIdResources<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['teams']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTeamsTeamIdResourcesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']>['resources']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpTeamsTeamIdResourcesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php']
          .teams(toValue(params))
          .resources.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/teams/resources/{providerId}/{resourceId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].teams
        .resources(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTeamsResourcesProviderIdResourceId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['teams']['resources']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['teams']['resources']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpTeamsResourcesProviderIdResourceIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].teams
          .resources(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpTextprocessingTasktypesQueryKey() {
  return ['ocs', '/ocs/v2.php/textprocessing/tasktypes'] as const
}

export function getOcsV2PhpTextprocessingTasktypesQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpTextprocessingTasktypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing.tasktypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTextprocessingTasktypes<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTextprocessingTasktypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasktypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTextprocessingTasktypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].textprocessing.tasktypes.get({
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

export function usePostOcsV2PhpTextprocessingSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['schedule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTextprocessingScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpTextprocessingTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/textprocessing/task/{id}', toValue(params)] as const
}

export function getOcsV2PhpTextprocessingTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpTextprocessingTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing
        .task(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTextprocessingTaskId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTextprocessingTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpTextprocessingTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].textprocessing
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0]>,
) {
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
        .task(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpTextprocessingTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['textprocessing']['task']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpTextprocessingTaskIdMutationOptions<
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

export function getOcsV2PhpTextprocessingTasksAppAppIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/textprocessing/tasks/app/{appId}', toValue(params), keyArgs] as const
}

export function getOcsV2PhpTextprocessingTasksAppAppIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpTextprocessingTasksAppAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].textprocessing.tasks
        .app(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTextprocessingTasksAppAppId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTextprocessingTasksAppAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['textprocessing']['tasks']['app']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpTextprocessingTasksAppAppIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].textprocessing.tasks
          .app(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpText2imageIsAvailableQueryKey() {
  return ['ocs', '/ocs/v2.php/text2image/is_available'] as const
}

export function getOcsV2PhpText2imageIsAvailableQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpText2imageIsAvailableQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].text2image.is_available.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpText2imageIsAvailable<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpText2imageIsAvailableQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['text2image']['is_available']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpText2imageIsAvailableQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].text2image.is_available.get({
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

export function usePostOcsV2PhpText2imageSchedule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['text2image']['schedule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpText2imageScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpText2imageTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>,
) {
  return ['ocs', '/ocs/v2.php/text2image/task/{id}', toValue(params)] as const
}

export function getOcsV2PhpText2imageTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>,
  options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpText2imageTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].text2image
        .task(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpText2imageTaskId<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpText2imageTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpText2imageTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].text2image
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>) {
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
        .task(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpText2imageTaskId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpText2imageTaskIdMutationOptions<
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

export function getOcsV2PhpText2imageTaskIdImageIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/text2image/task/{id}/image/{index}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOcsV2PhpText2imageTaskIdImageIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0]
  >,
  options: Parameters<
    ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpText2imageTaskIdImageIndexQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].text2image
        .task(toValue(params))
        .image(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpText2imageTaskIdImageIndex<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['text2image']['task']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpText2imageTaskIdImageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<(typeof client.ocs)['v2.php']['text2image']['task']>['image']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpText2imageTaskIdImageIndexQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].text2image
          .task(toValue(params))
          .image(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpText2imageTasksAppAppIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/text2image/tasks/app/{appId}', toValue(params), keyArgs] as const
}

export function getOcsV2PhpText2imageTasksAppAppIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpText2imageTasksAppAppIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].text2image.tasks
        .app(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpText2imageTasksAppAppId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpText2imageTasksAppAppIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['text2image']['tasks']['app']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpText2imageTasksAppAppIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].text2image.tasks
          .app(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getOcsV2PhpTranslationLanguagesQueryKey() {
  return ['ocs', '/ocs/v2.php/translation/languages'] as const
}

export function getOcsV2PhpTranslationLanguagesQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['translation']['languages']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpTranslationLanguagesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].translation.languages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTranslationLanguages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['languages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTranslationLanguagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['translation']['languages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTranslationLanguagesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].translation.languages.get({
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

export function usePostOcsV2PhpTranslationTranslate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['translation']['translate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTranslationTranslateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpSearchProvidersQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/search/providers', keyArgs] as const
}

export function getOcsV2PhpSearchProvidersQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpSearchProvidersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].search.providers.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpSearchProviders<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['search']['providers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpSearchProvidersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['search']['providers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpSearchProvidersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].search.providers.get({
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

export function getOcsV2PhpSearchProvidersProviderIdSearchQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'ocs',
    '/ocs/v2.php/search/providers/{providerId}/search',
    toValue(params),
    keyArgs,
  ] as const
}

export function getOcsV2PhpSearchProvidersProviderIdSearchQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpSearchProvidersProviderIdSearchQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].search
        .providers(toValue(params))
        .search.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpSearchProvidersProviderIdSearch<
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
  params: MaybeRefOrGetter<Parameters<(typeof client.ocs)['v2.php']['search']['providers']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpSearchProvidersProviderIdSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['search']['providers']>['search']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpSearchProvidersProviderIdSearchQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].search
          .providers(toValue(params))
          .search.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAvatarUserIdSizeDarkQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'index.php',
    '/index.php/avatar/{userId}/{size}/dark',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getIndexPhpAvatarUserIdSizeDarkQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAvatarUserIdSizeDarkQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php']
        .avatar(toValue(params))(toValue(params2))
        .dark.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAvatarUserIdSizeDark<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAvatarUserIdSizeDarkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIndexPhpAvatarUserIdSizeDarkQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php']
          .avatar(toValue(params))(toValue(params2))
          .dark.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAvatarUserIdSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'index.php',
    '/index.php/avatar/{userId}/{size}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getIndexPhpAvatarUserIdSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAvatarUserIdSizeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php']
        .avatar(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAvatarUserIdSize<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['index.php']['avatar']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAvatarUserIdSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['index.php']['avatar']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpAvatarUserIdSizeQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php']
          .avatar(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpCsrftokenQueryKey() {
  return ['index.php', '/index.php/csrftoken'] as const
}

export function getIndexPhpCsrftokenQueryOptions(
  options?: Parameters<(typeof client)['index.php']['csrftoken']['get']>[0],
) {
  return {
    queryKey: getIndexPhpCsrftokenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].csrftoken.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpCsrftoken<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['csrftoken']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpCsrftokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['csrftoken']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpCsrftokenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].csrftoken.get({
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

export function usePostIndexPhpLoginV2Poll<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['poll']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexPhpLoginV2PollMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostIndexPhpLoginV2<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['v2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexPhpLoginV2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexPhpAvatarGuestGuestNameSizeQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']['guest']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'index.php',
    '/index.php/avatar/guest/{guestName}/{size}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getIndexPhpAvatarGuestGuestNameSizeQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']['guest']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAvatarGuestGuestNameSizeQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].avatar
        .guest(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAvatarGuestGuestNameSize<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']['guest']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpAvatarGuestGuestNameSizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getIndexPhpAvatarGuestGuestNameSizeQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].avatar
          .guest(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']['guest']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0]
  >,
) {
  return [
    'index.php',
    '/index.php/avatar/guest/{guestName}/{size}/dark',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getIndexPhpAvatarGuestGuestNameSizeDarkQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']['guest']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].avatar
        .guest(toValue(params))(toValue(params2))
        .dark.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpAvatarGuestGuestNameSizeDark<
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['index.php']['avatar']['guest']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client)['index.php']['avatar']['guest']>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['index.php']['avatar']['guest']>>['dark']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpAvatarGuestGuestNameSizeDarkQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].avatar
          .guest(toValue(params))(toValue(params2))
          .dark.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostIndexPhpLoginConfirm<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['login']['confirm']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexPhpLoginConfirmMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexPhpOcmProviderQueryKey() {
  return ['index.php', '/index.php/ocm-provider'] as const
}

export function getIndexPhpOcmProviderQueryOptions(
  options?: Parameters<(typeof client)['index.php']['ocm-provider']['get']>[0],
) {
  return {
    queryKey: getIndexPhpOcmProviderQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php']['ocm-provider'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpOcmProvider<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['ocm-provider']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpOcmProviderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['ocm-provider']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpOcmProviderQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php']['ocm-provider'].get({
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

export function getIndexPhpCorePreviewPngQueryKey(
  options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/preview.png', keyArgs] as const
}

export function getIndexPhpCorePreviewPngQueryOptions(
  options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0],
) {
  return {
    queryKey: getIndexPhpCorePreviewPngQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].core['preview.png'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpCorePreviewPng<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['preview.png']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpCorePreviewPngQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['core']['preview.png']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpCorePreviewPngQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].core['preview.png'].get({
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

export function getIndexPhpCorePreviewQueryKey(
  options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/preview', keyArgs] as const
}

export function getIndexPhpCorePreviewQueryOptions(
  options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0],
) {
  return {
    queryKey: getIndexPhpCorePreviewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].core.preview.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpCorePreview<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['preview']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpCorePreviewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['index.php']['core']['preview']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpCorePreviewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].core.preview.get({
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

export function getIndexPhpCoreMimeiconQueryKey(
  options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['index.php', '/index.php/core/mimeicon', keyArgs] as const
}

export function getIndexPhpCoreMimeiconQueryOptions(
  options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0],
) {
  return {
    queryKey: getIndexPhpCoreMimeiconQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].core.mimeicon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpCoreMimeicon<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['index.php']['core']['mimeicon']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpCoreMimeiconQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['index.php']['core']['mimeicon']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexPhpCoreMimeiconQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].core.mimeicon.get({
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

export function getIndexPhpCoreReferencesPreviewReferenceIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['core']['references']['preview']>[0]
  >,
) {
  return ['index.php', '/index.php/core/references/preview/{referenceId}', toValue(params)] as const
}

export function getIndexPhpCoreReferencesPreviewReferenceIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['core']['references']['preview']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getIndexPhpCoreReferencesPreviewReferenceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['index.php'].core.references
        .preview(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndexPhpCoreReferencesPreviewReferenceId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['index.php']['core']['references']['preview']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getIndexPhpCoreReferencesPreviewReferenceIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['index.php']['core']['references']['preview']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIndexPhpCoreReferencesPreviewReferenceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['index.php'].core.references
          .preview(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostIndexPhpCoreWipeCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['check']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexPhpCoreWipeCheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostIndexPhpCoreWipeSuccess<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['index.php']['core']['wipe']['success']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexPhpCoreWipeSuccessMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatusPhpQueryKey() {
  return ['status.php', '/status.php'] as const
}

export function getStatusPhpQueryOptions(
  options?: Parameters<(typeof client)['status.php']['get']>[0],
) {
  return {
    queryKey: getStatusPhpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['status.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStatusPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['status.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['status.php']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['status.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['status.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStatusPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['status.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStatusPhpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['status.php'].get({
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

export function getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey() {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes'] as const
}

export function getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].taskprocessing.tasks_consumer.tasktypes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksConsumerTasktypes<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasktypes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTaskprocessingTasksConsumerTasktypesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].taskprocessing.tasks_consumer.tasktypes.get({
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

export function usePostOcsV2PhpTaskprocessingTasksConsumerSchedule<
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
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksConsumerScheduleMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0]
  >,
) {
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_consumer/task/{id}', toValue(params)] as const
}

export function getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
        .task(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksConsumerTaskId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getOcsV2PhpTaskprocessingTasksConsumerTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_consumer
          .task(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0]
  >,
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
        .task(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOcsV2PhpTaskprocessingTasksConsumerTaskId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['task']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOcsV2PhpTaskprocessingTasksConsumerTaskIdMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
    >[0]
  >,
) {
  return [
    'ocs',
    '/ocs/v2.php/taskprocessing/tasks_provider/{taskId}/file/{fileId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
    >[0]
  >,
  options: Parameters<
    ReturnType<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing
        .tasks_provider(toValue(params))
        .file(toValue(params2))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileId<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
    >[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>['file']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getOcsV2PhpTaskprocessingTasksProviderTaskIdFileFileIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing
          .tasks_provider(toValue(params))
          .file(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
) {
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
        .tasks_provider(toValue(params))
        .file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdFile<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksProviderTaskIdFileMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
) {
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
        .tasks_provider(toValue(params))
        .progress.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdProgress<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksProviderTaskIdProgressMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
) {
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
        .tasks_provider(toValue(params))
        .result.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdResult<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTaskprocessingTasksProviderTaskIdResultMutationOptions<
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
) {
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
        .tasks_provider(toValue(params))
        ['stream-result'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResult<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostOcsV2PhpTaskprocessingTasksProviderTaskIdStreamResultMutationOptions<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']>[0]
  >,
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
        .tasks(toValue(params))
        .cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancel<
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['tasks_consumer']['tasks']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
    getPostOcsV2PhpTaskprocessingTasksConsumerTasksTaskIdCancelMutationOptions<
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

export function getOcsV2PhpTaskprocessingTasksProviderNextQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/next', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksProviderNextQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpTaskprocessingTasksProviderNextQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_provider.next.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksProviderNext<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderNextQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTaskprocessingTasksProviderNextQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.tasks_provider.next.get({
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

export function getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/tasks_provider/next_batch', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryOptions(
  options: Parameters<
    (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
  >[0],
) {
  return {
    queryKey: getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs[
        'v2.php'
      ].taskprocessing.tasks_provider.next_batch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingTasksProviderNextBatch<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.ocs)['v2.php']['taskprocessing']['tasks_provider']['next_batch']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTaskprocessingTasksProviderNextBatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs[
          'v2.php'
        ].taskprocessing.tasks_provider.next_batch.get({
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

export function getOcsV2PhpTaskprocessingQueueStatsQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/taskprocessing/queue_stats', keyArgs] as const
}

export function getOcsV2PhpTaskprocessingQueueStatsQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpTaskprocessingQueueStatsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].taskprocessing.queue_stats.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTaskprocessingQueueStats<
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
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTaskprocessingQueueStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['taskprocessing']['queue_stats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTaskprocessingQueueStatsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].taskprocessing.queue_stats.get({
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

export function getOcsV2PhpTwofactorStateQueryKey(
  options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ocs', '/ocs/v2.php/twofactor/state', keyArgs] as const
}

export function getOcsV2PhpTwofactorStateQueryOptions(
  options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0],
) {
  return {
    queryKey: getOcsV2PhpTwofactorStateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ocs['v2.php'].twofactor.state.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useOcsV2PhpTwofactorState<
  TData = Extract<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getOcsV2PhpTwofactorStateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.ocs)['v2.php']['twofactor']['state']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getOcsV2PhpTwofactorStateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ocs['v2.php'].twofactor.state.get({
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

export function usePostOcsV2PhpTwofactorEnable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTwofactorEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostOcsV2PhpTwofactorDisable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ocs)['v2.php']['twofactor']['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOcsV2PhpTwofactorDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
