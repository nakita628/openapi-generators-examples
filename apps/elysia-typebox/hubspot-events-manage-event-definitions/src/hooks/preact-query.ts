import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getEventsKey() {
  return ['events'] as const
}

export function getEvents202609EventDefinitionsQueryKey(
  options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['events', '/events/2026-09/event-definitions', keyArgs] as const
}

export function getEvents202609EventDefinitionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvents202609EventDefinitionsQueryKey>
  >({
    queryKey: getEvents202609EventDefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['2026-09']['event-definitions'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvents202609EventDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvents202609EventDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvents202609EventDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvents202609EventDefinitions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvents202609EventDefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvents202609EventDefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEvents202609EventDefinitionsMutationKey() {
  return ['events', '/events/2026-09/event-definitions', 'POST'] as const
}

export function getPostEvents202609EventDefinitionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609EventDefinitionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']['event-definitions'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents202609EventDefinitions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['2026-09']['event-definitions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[0]
          options?: Parameters<(typeof client.events)['2026-09']['event-definitions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvents202609EventDefinitionsMutationOptions<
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

export function getEvents202609EventDefinitionsEventNameQueryKey(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
) {
  return ['events', '/events/2026-09/event-definitions/{eventName}', params] as const
}

export function getEvents202609EventDefinitionsEventNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvents202609EventDefinitionsEventNameQueryKey>
  >({
    queryKey: getEvents202609EventDefinitionsEventNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvents202609EventDefinitionsEventName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvents202609EventDefinitionsEventNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvents202609EventDefinitionsEventNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvents202609EventDefinitionsEventName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvents202609EventDefinitionsEventNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.events)['2026-09']['event-definitions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvents202609EventDefinitionsEventNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEvents202609EventDefinitionsEventNameMutationKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}', 'DELETE'] as const
}

export function getDeleteEvents202609EventDefinitionsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvents202609EventDefinitionsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteEvents202609EventDefinitionsEventNameMutationOptions<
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

export function getPatchEvents202609EventDefinitionsEventNameMutationKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}', 'PATCH'] as const
}

export function getPatchEvents202609EventDefinitionsEventNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvents202609EventDefinitionsEventNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvents202609EventDefinitionsEventName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchEvents202609EventDefinitionsEventNameMutationOptions<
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

export function getPostEvents202609EventDefinitionsEventNamePropertyMutationKey() {
  return ['events', '/events/2026-09/event-definitions/{eventName}/property', 'POST'] as const
}

export function getPostEvents202609EventDefinitionsEventNamePropertyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609EventDefinitionsEventNamePropertyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .property.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents202609EventDefinitionsEventNameProperty<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvents202609EventDefinitionsEventNamePropertyMutationOptions<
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

export function getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey() {
  return [
    'events',
    '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    'DELETE',
  ] as const
}

export function getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .property(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEvents202609EventDefinitionsEventNamePropertyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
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

export function getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey() {
  return [
    'events',
    '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    'PATCH',
  ] as const
}

export function getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09']
        ['event-definitions'](params)
        .property(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchEvents202609EventDefinitionsEventNamePropertyPropertyName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.events)['2026-09']['event-definitions']>[0],
  params2: Parameters<
    ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.events)['2026-09']['event-definitions']>['property']
            >['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchEvents202609EventDefinitionsEventNamePropertyPropertyNameMutationOptions<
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

export function getPostEvents202609SendBatchMutationKey() {
  return ['events', '/events/2026-09/send/batch', 'POST'] as const
}

export function getPostEvents202609SendBatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
      options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEvents202609SendBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.events['2026-09'].send.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEvents202609SendBatch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.events)['2026-09']['send']['batch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[0]
          options?: Parameters<(typeof client.events)['2026-09']['send']['batch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEvents202609SendBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
